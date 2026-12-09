import { DEFAULT_SCHEMA, EDITORIAL_SCHEMA_ID, isEditorialSchema, validateFieldValues, type EditorialSchema } from '../editorial-schema/schema'
import { prepareImportItem, type ImportDecision } from '../editorial-exchange/prepare-import'
import type { DecodedExchange, JsonObject } from '../editorial-exchange/codec'
import { exchangeTemporal } from '../editorial-exchange/temporal'
import { planDependencies } from '../editorial-exchange/dependencies'
import { isCivilDate, isInstant } from '../editorial-dates/dates'
import { isTagColor, type TagColor } from './tagColors'
import type { StandardCatalogField, StandardCatalogs, StandardEditorialValues } from '../editorial-schema/EditorialStandardFields'

export const DRAFT_STATE_ID = 'draft'
export const REVIEW_STATE_ID = 'review'
export const READY_STATE_ID = 'ready'

export type StudioBody = { version: 1; document: Record<string, unknown> }
export type Artifact = {
  id: string
  title: string
  content: string
  revision: number
  stateId: string
  tagIds: string[]
  createdAt?: number
  updatedAt?: number
  dueDate?: string
  body?: StudioBody
  schemaId?: string
  schemaValues?: Record<string, unknown>
  standardValues?: StandardEditorialValues
}
export type Draft = Omit<Artifact, 'revision' | 'createdAt' | 'updatedAt'>
export type Classification = { id: string; name: string; color?: TagColor }
export type ViewId = 'drafts' | 'review' | 'all'
export type ViewFilters = { text: string; stateId: string | null; tagIds: string[] }

type Catalog = { states: Classification[]; tags: Classification[] }
type ClassificationKind = keyof Catalog
type Abort = (error: unknown) => void

const DB_NAME = 'content-deck.studio.v1'
// Older versions must not write records containing fields they do not understand.
const DB_VERSION = 7
const ARTIFACTS = 'artifacts'
const SETTINGS = 'studio-settings'
const CATALOG_KEY = 'catalog'
const SCHEMAS_KEY = 'editorial-schemas'
const STANDARD_CATALOGS_KEY = 'editorial-standard-catalogs'

export class ConflictError extends Error {}
export class RevisionLimitError extends Error {}
export class SchemaValidationError extends Error {}

function initialCatalog(): Catalog {
  return {
    states: [
      { id: DRAFT_STATE_ID, name: 'Rascunho' },
      { id: REVIEW_STATE_ID, name: 'Revisão' },
      { id: READY_STATE_ID, name: 'Pronto' },
    ],
    tags: [],
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isId(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0
}

function isIds(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(isId) && new Set(value).size === value.length
}

function isBody(value: unknown): value is StudioBody {
  return isRecord(value) && value.version === 1 && isRecord(value.document)
    && value.document.type === 'doc' && Array.isArray(value.document.content)
}

function isDraft(value: unknown): value is Draft {
  return isRecord(value) && isId(value.id) && typeof value.title === 'string'
    && typeof value.content === 'string' && isId(value.stateId) && isIds(value.tagIds)
    && (value.body === undefined || isBody(value.body))
    && (value.dueDate === undefined || (typeof value.dueDate === 'string' && isCivilDate(value.dueDate)))
    && (value.schemaId === undefined || isId(value.schemaId))
    && (value.schemaValues === undefined || isRecord(value.schemaValues))
    && (value.standardValues === undefined || isStandardValues(value.standardValues))
}

const standardFields = ['summary', 'objective', 'audience', 'category', 'channel', 'format'] as const
const standardReferences = ['category', 'channel', 'format'] as const
function isStandardValues(value: unknown): value is StandardEditorialValues {
  return isRecord(value) && Object.keys(value).every(key => standardFields.some(field => field === key))
    && Object.values(value).every(item => typeof item === 'string')
}

function decodeStandardCatalogs(value: unknown): StandardCatalogs {
  if (value === undefined) return { category: [], channel: [], format: [] }
  if (!isRecord(value) || Object.keys(value).length !== standardReferences.length
    || !standardReferences.every(field => Object.hasOwn(value, field) && isClassificationList(value[field]))) {
    throw new SchemaValidationError('Invalid editorial catalogs')
  }
  return value as unknown as StandardCatalogs
}

function checkStandardValues(draft: Draft, catalogs: StandardCatalogs) {
  for (const field of standardReferences) {
    const id = draft.standardValues?.[field]
    if (id !== undefined && !catalogs[field].some(option => option.id === id)) throw new SchemaValidationError('Unknown editorial reference')
  }
}

function decodeSchemas(value: unknown): EditorialSchema[] {
  if (value === undefined) return [DEFAULT_SCHEMA]
  if (!Array.isArray(value) || !value.every(isEditorialSchema)
    || new Set(value.map(schema => schema.id)).size !== value.length
    || value.some(schema => schema.id === EDITORIAL_SCHEMA_ID)) throw new SchemaValidationError('Invalid schemas')
  return [DEFAULT_SCHEMA, ...value]
}

function checkEditorial(draft: Draft, schemas: EditorialSchema[], catalog: Catalog) {
  const schema = schemas.find(item => item.id === (draft.schemaId ?? EDITORIAL_SCHEMA_ID))
  if (!schema) throw new SchemaValidationError('Unknown schema')
  const validation = validateFieldValues(schema, draft.schemaValues ?? {}, {
    civilDate: isCivilDate, instant: isInstant,
    classifications: { states: catalog.states.map(item => item.id), tags: catalog.tags.map(item => item.id) },
  })
  if (!validation.canSave || (draft.stateId === READY_STATE_ID && !validation.canMarkReady)) {
    throw new SchemaValidationError('Invalid editorial values')
  }
}

function isTimestamp(value: unknown): value is number | undefined {
  return value === undefined || (typeof value === 'number' && Number.isSafeInteger(value) && Math.abs(value) <= 8.64e15)
}

function decodeArtifact(value: unknown): Artifact {
  if (!isRecord(value) || typeof value.revision !== 'number' || !Number.isSafeInteger(value.revision) || value.revision < 1) {
    throw new Error('Invalid Studio artifact')
  }
  if (!isTimestamp(value.createdAt) || !isTimestamp(value.updatedAt)) {
    throw new Error('Invalid Studio artifact date')
  }

  // Project v1 records onto the current model without modifying their text or stored revision.
  const legacy = value.stateId === undefined && value.tagIds === undefined &&
    value.updatedAt === undefined && value.body === undefined
  const artifact = legacy ? { ...value, stateId: DRAFT_STATE_ID, tagIds: [] } : value
  if (!isDraft(artifact)) throw new Error('Invalid Studio artifact')
  return { ...artifact, revision: value.revision, createdAt: value.createdAt, updatedAt: value.updatedAt }
}

function isClassification(value: unknown): value is Classification {
  return isRecord(value) && isId(value.id) && typeof value.name === 'string' && value.name.trim().length > 0
    && (value.color === undefined || isTagColor(value.color))
}

function isClassificationList(value: unknown): value is Classification[] {
  return Array.isArray(value) && value.every(isClassification)
    && new Set(value.map(item => item.id)).size === value.length
}

function decodeCatalog(value: unknown): Catalog {
  if (value === undefined) return initialCatalog()
  if (!isRecord(value) || !isClassificationList(value.states) || value.states.some(item => item.color !== undefined) || !isClassificationList(value.tags)) {
    throw new Error('Invalid Studio classification')
  }
  const catalog = { states: value.states, tags: value.tags }
  if (!initialCatalog().states.every(initial => catalog.states.some(state => state.id === initial.id))) {
    throw new Error('Missing initial Studio states')
  }
  return catalog
}

function checkReferences(value: { stateId: string | null; tagIds: string[] }, catalog: Catalog) {
  if (value.stateId !== null && !catalog.states.some(state => state.id === value.stateId)
    || value.tagIds.some(id => !catalog.tags.some(tag => tag.id === id))) {
    throw new Error('Unknown Studio classification')
  }
}

function decodeViewFilters(value: unknown): ViewFilters | null {
  if (value === undefined) return null
  if (!isRecord(value) || typeof value.text !== 'string' || (value.stateId !== null && !isId(value.stateId))
    || !isIds(value.tagIds)) {
    throw new Error('Invalid Studio view filters')
  }
  return { text: value.text, stateId: value.stateId, tagIds: value.tagIds }
}

let opening: Promise<IDBDatabase> | undefined

function open(): Promise<IDBDatabase> {
  if (opening) return opening

  const request = indexedDB.open(DB_NAME, DB_VERSION)
  opening = new Promise((resolve, reject) => {
    let blocked = false
    request.onupgradeneeded = event => {
      const db = request.result
      if (event.oldVersion < 1) db.createObjectStore(ARTIFACTS, { keyPath: 'id' })
      if (event.oldVersion < 2) db.createObjectStore(SETTINGS)
    }
    request.onerror = () => {
      opening = undefined
      reject(request.error)
    }
    request.onblocked = () => {
      blocked = true
      // Keep sharing this rejection until the browser releases the queued open request.
      reject(new Error('Studio database upgrade is blocked'))
    }
    request.onsuccess = () => {
      const db = request.result
      opening = undefined
      db.onversionchange = () => db.close()
      if (blocked) {
        db.close()
        return
      }
      resolve(db)
      // All callers awaiting this open start their transactions before closing the connection.
      // IndexedDB finishes those transactions even after close() prevents new ones.
      queueMicrotask(() => db.close())
    }
  })
  return opening
}

function read<T>(request: IDBRequest<T>, onValue: (value: T) => void, abort: Abort) {
  request.onsuccess = () => {
    try {
      onValue(request.result)
    } catch (error) {
      abort(error)
    }
  }
}

async function transact<T>(
  stores: string | string[],
  mode: IDBTransactionMode,
  run: (tx: IDBTransaction, result: (value: T) => void, abort: Abort) => void,
): Promise<T> {
  const db = await open()
  return new Promise((resolve, reject) => {
    let tx: IDBTransaction
    try {
      tx = db.transaction(stores, mode)
    } catch (error) {
      reject(error)
      return
    }

    let failure: unknown
    let finish: (() => void) | undefined
    tx.oncomplete = () => {
      if (finish) finish()
      else reject(new Error('Missing Studio transaction result'))
    }
    tx.onabort = () => {
      reject(failure ?? tx.error ?? new Error('Studio transaction aborted'))
    }

    const result = (value: T) => { finish = () => resolve(value) }
    const abort: Abort = error => {
      failure = error
      tx.abort()
    }

    try {
      run(tx, result, abort)
    } catch (error) {
      abort(error)
    }
  })
}

function readCatalog(tx: IDBTransaction, abort: Abort, onCatalog: (catalog: Catalog) => void) {
  read(tx.objectStore(SETTINGS).get(CATALOG_KEY), value => onCatalog(decodeCatalog(value)), abort)
}

export function listArtifacts(): Promise<Artifact[]> {
  return transact([ARTIFACTS, SETTINGS], 'readonly', (tx, result, abort) => {
    readCatalog(tx, abort, catalog => {
      read(tx.objectStore(ARTIFACTS).getAll(), values => {
        const artifacts = values.map(decodeArtifact)
        for (const artifact of artifacts) checkReferences(artifact, catalog)
        result(artifacts)
      }, abort)
    })
  })
}

/** Read all export dependencies under one IndexedDB snapshot. */
export function readExchangeSnapshot(): Promise<{ pieces: Artifact[]; catalog: Catalog; schemas: EditorialSchema[]; standardCatalogs: StandardCatalogs }> {
  return transact([ARTIFACTS, SETTINGS], 'readonly', (tx, result, abort) => {
    readCatalog(tx, abort, catalog => {
      read(tx.objectStore(SETTINGS).get(SCHEMAS_KEY), schemaValue => {
        const schemas = decodeSchemas(schemaValue)
        read(tx.objectStore(SETTINGS).get(STANDARD_CATALOGS_KEY), standardValue => {
        const standardCatalogs = decodeStandardCatalogs(standardValue)
        read(tx.objectStore(ARTIFACTS).getAll(), values => {
          const pieces = values.map(decodeArtifact)
          for (const piece of pieces) checkReferences(piece, catalog)
          result({ pieces, catalog, schemas, standardCatalogs })
        }, abort)
        }, abort)
      }, abort)
    })
  })
}

/** Revalidate against live storage and insert exactly one item without inventing dates. */
export function importExchangeItem(decoded: DecodedExchange, sourceIndex: number,
  projectBody: (document: JsonObject) => string | null): Promise<ImportDecision> {
  return transact([ARTIFACTS, SETTINGS], 'readwrite', (tx, result, abort) => {
    const index = decoded.acceptedIndexes.indexOf(sourceIndex)
    const source = decoded.items[index]
    if (!source) { result({ status: 'rejected', reason: 'Item inválido.' }); return }
    readCatalog(tx, abort, catalog => {
      read(tx.objectStore(SETTINGS).get(SCHEMAS_KEY), schemaValue => {
        const schemas = decodeSchemas(schemaValue)
        read(tx.objectStore(SETTINGS).get(STANDARD_CATALOGS_KEY), standardValue => {
        const standardCatalogs = decodeStandardCatalogs(standardValue)
        const store = tx.objectStore(ARTIFACTS)
        read(store.get(source.sourceId), existing => {
          if (existing !== undefined) { result({ status: 'rejected', reason: 'Identidade já existe; nenhum conteúdo foi sobrescrito.' }); return }
          const plan = planDependencies(decoded, sourceIndex, { schemas, catalogs: { ...catalog, ...standardCatalogs } })
          if (!plan.ok) { result({ status: 'rejected', reason: plan.reason }); return }
          const nextCatalog = { states: plan.value.catalogs.states, tags: plan.value.catalogs.tags }
          const nextStandard = { category: plan.value.catalogs.category, channel: plan.value.catalogs.channel, format: plan.value.catalogs.format }
          const decision = prepareImportItem({ decoded, sourceIndex, target: { exists: false, ...nextCatalog, standardCatalogs: nextStandard, schemas: plan.value.schemas }, projectBody, temporal: exchangeTemporal })
          if (decision.status === 'rejected') { result(decision); return }
          if (!isDraft(decision.value)) { result({ status: 'rejected', reason: 'Peça importada inválida.' }); return }
          checkReferences(decision.value, nextCatalog as Catalog)
          checkEditorial(decision.value, [...plan.value.schemas], nextCatalog as Catalog)
          checkStandardValues(decision.value, nextStandard)
          const piece: Artifact = { ...decision.value, revision: 1 }
          tx.objectStore(SETTINGS).put(nextCatalog, CATALOG_KEY)
          tx.objectStore(SETTINGS).put(nextStandard, STANDARD_CATALOGS_KEY)
          tx.objectStore(SETTINGS).put(plan.value.schemas.filter(schema => schema.id !== EDITORIAL_SCHEMA_ID), SCHEMAS_KEY)
          store.add(piece)
          result(decision)
        }, abort)
        }, abort)
      }, abort)
    })
  })
}

export function saveArtifact(draft: Draft, expectedRevision: number | null): Promise<Artifact> {
  return transact([ARTIFACTS, SETTINGS], 'readwrite', (tx, result, abort) => {
    if (!isDraft(draft)) throw new Error('Invalid Studio draft')
    readCatalog(tx, abort, catalog => {
      checkReferences(draft, catalog)
      read(tx.objectStore(SETTINGS).get(SCHEMAS_KEY), schemaValue => {
      checkEditorial(draft, decodeSchemas(schemaValue), catalog)
      read(tx.objectStore(SETTINGS).get(STANDARD_CATALOGS_KEY), standardValue => {
      checkStandardValues(draft, decodeStandardCatalogs(standardValue))
      const store = tx.objectStore(ARTIFACTS)
      read(store.get(draft.id), value => {
        const current = value === undefined ? null : decodeArtifact(value)
        if ((current?.revision ?? null) !== expectedRevision) throw new ConflictError()
        if (expectedRevision === Number.MAX_SAFE_INTEGER) throw new RevisionLimitError()

        const now = Date.now()
        const artifact: Artifact = {
          ...current,
          ...draft,
          revision: (expectedRevision ?? 0) + 1,
          ...(current === null ? { createdAt: now } : {}),
          updatedAt: now,
        }
        // Creation is storage-owned; draft payloads cannot invent or replace it.
        if (current) {
          if (current.createdAt === undefined) delete artifact.createdAt
          else artifact.createdAt = current.createdAt
        }
        if (draft.body === undefined) delete artifact.body
        if (draft.dueDate === undefined) delete artifact.dueDate
        if (draft.standardValues === undefined) delete artifact.standardValues

        // A create must never replace an existing record, even if its payload is identical.
        if (expectedRevision === null) store.add(artifact)
        else store.put(artifact)
        result(artifact)
      }, abort)
      }, abort)
      }, abort)
    })
  })
}

/** Delete only the version that the person confirmed, in the same transaction. */
export function deleteArtifact(id: string, expectedRevision: number): Promise<void> {
  return transact(ARTIFACTS, 'readwrite', (tx, result, abort) => {
    if (!isId(id) || !Number.isSafeInteger(expectedRevision) || expectedRevision < 1) throw new Error('Invalid Studio artifact identity')
    const store = tx.objectStore(ARTIFACTS)
    read(store.get(id), value => {
      if (value === undefined || decodeArtifact(value).revision !== expectedRevision) throw new ConflictError()
      store.delete(id)
      result(undefined)
    }, abort)
  })
}

export function listStandardCatalogs(): Promise<StandardCatalogs> {
  return transact(SETTINGS, 'readonly', (tx, result, abort) => {
    read(tx.objectStore(SETTINGS).get(STANDARD_CATALOGS_KEY), value => result(decodeStandardCatalogs(value)), abort)
  })
}

export function saveStandardCatalogEntry(kind: StandardCatalogField, entry: Classification, expectedName: string | null): Promise<Classification> {
  return transact(SETTINGS, 'readwrite', (tx, result, abort) => {
    if (!standardReferences.includes(kind) || !isClassification(entry)) throw new SchemaValidationError('Invalid editorial classification')
    const settings = tx.objectStore(SETTINGS)
    read(settings.get(STANDARD_CATALOGS_KEY), value => {
      const catalog = decodeStandardCatalogs(value)
      const list = catalog[kind]
      const current = list.find(item => item.id === entry.id)
      if ((current?.name ?? null) !== expectedName) throw new ConflictError()
      const next = { id: entry.id, name: entry.name.trim() }
      settings.put({ ...catalog, [kind]: current ? list.map(item => item.id === next.id ? next : item) : [...list, next] }, STANDARD_CATALOGS_KEY)
      result(next)
    }, abort)
  })
}

export function listEditorialSchemas(): Promise<EditorialSchema[]> {
  return transact(SETTINGS, 'readonly', (tx, result, abort) => {
    read(tx.objectStore(SETTINGS).get(SCHEMAS_KEY), value => result(decodeSchemas(value)), abort)
  })
}

/** Persist only additive schema evolution; validate all affected pieces atomically. */
export function saveEditorialSchema(schema: EditorialSchema, expectedVersion: number | null): Promise<EditorialSchema> {
  return transact([ARTIFACTS, SETTINGS], 'readwrite', (tx, result, abort) => {
    if (!isEditorialSchema(schema) || schema.id === EDITORIAL_SCHEMA_ID) throw new SchemaValidationError('Invalid schema')
    const settings = tx.objectStore(SETTINGS)
    read(settings.get(SCHEMAS_KEY), value => {
      const schemas = decodeSchemas(value).filter(item => item.id !== EDITORIAL_SCHEMA_ID)
      const previous = schemas.find(item => item.id === schema.id)
      if ((previous?.version ?? null) !== expectedVersion || schema.version !== (expectedVersion ?? 0) + 1) throw new ConflictError()
      if (previous) {
        for (const old of previous.fields) {
          const next = schema.fields.find(field => field.id === old.id)
          if (!next || next.type !== old.type || next.catalogId !== old.catalogId
            || old.options?.some(option => !next.options?.some(item => item.id === option.id))) {
            throw new SchemaValidationError('Incompatible schema change')
          }
        }
      }
      readCatalog(tx, abort, catalog => {
        read(tx.objectStore(ARTIFACTS).getAll(), records => {
          for (const record of records) {
            const artifact = decodeArtifact(record)
            if (artifact.schemaId === schema.id) checkEditorial(artifact, [schema], catalog)
          }
          settings.put([...schemas.filter(item => item.id !== schema.id), schema], SCHEMAS_KEY)
          result(schema)
        }, abort)
      })
    }, abort)
  })
}

export function listClassification(): Promise<Catalog> {
  return transact(SETTINGS, 'readonly', (tx, result, abort) => readCatalog(tx, abort, result))
}

export function saveClassification(
  kind: ClassificationKind,
  item: Classification,
  expected: Classification | null,
): Promise<Classification> {
  return transact(SETTINGS, 'readwrite', (tx, result, abort) => {
    if (!isClassification(item) || (kind !== 'tags' && item.color !== undefined)) throw new Error('Invalid Studio classification')
    const next: Classification = { id: item.id, name: item.name.trim(), ...(item.color === undefined ? {} : { color: item.color }) }
    readCatalog(tx, abort, catalog => {
      const list = catalog[kind]
      const index = list.findIndex(option => option.id === next.id)
      const current = list[index]
      if (expected === null ? current !== undefined : !current || current.id !== expected.id || current.name !== expected.name || current.color !== expected.color) throw new ConflictError()

      if (index === -1) list.push(next)
      else list[index] = next

      tx.objectStore(SETTINGS).put(catalog, CATALOG_KEY)
      result(next)
    })
  })
}

export function readViewFilters(id: ViewId): Promise<ViewFilters | null> {
  return transact(SETTINGS, 'readonly', (tx, result, abort) => {
    readCatalog(tx, abort, catalog => {
      read(tx.objectStore(SETTINGS).get(`view:${id}`), value => {
        const filters = decodeViewFilters(value)
        if (filters) checkReferences(filters, catalog)
        result(filters)
      }, abort)
    })
  })
}

export function saveViewFilters(id: ViewId, filters: ViewFilters): Promise<void> {
  return transact(SETTINGS, 'readwrite', (tx, result, abort) => {
    const next = decodeViewFilters(filters)
    if (!next) throw new Error('Missing Studio view filters')
    readCatalog(tx, abort, catalog => {
      checkReferences(next, catalog)
      const settings = tx.objectStore(SETTINGS)
      const key = `view:${id}`
      read(settings.get(key), value => {
        const current = decodeViewFilters(value)
        if (current) checkReferences(current, catalog)
        settings.put(next, key)
        result(undefined)
      }, abort)
    })
  })
}
