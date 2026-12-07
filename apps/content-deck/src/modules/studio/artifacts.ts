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
  updatedAt?: number
  body?: StudioBody
}
export type Draft = Omit<Artifact, 'revision' | 'updatedAt'>
export type Classification = { id: string; name: string }
export type ViewId = 'drafts' | 'review' | 'all'
export type ViewFilters = { text: string; stateId: string | null; tagIds: string[] }

type Catalog = { states: Classification[]; tags: Classification[] }
type ClassificationKind = keyof Catalog
type Abort = (error: unknown) => void

const DB_NAME = 'content-deck.studio.v1'
const DB_VERSION = 2
const ARTIFACTS = 'artifacts'
const SETTINGS = 'studio-settings'
const CATALOG_KEY = 'catalog'

export class ConflictError extends Error {}
export class RevisionLimitError extends Error {}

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
}

function decodeArtifact(value: unknown): Artifact {
  if (!isRecord(value) || typeof value.revision !== 'number' || !Number.isSafeInteger(value.revision) || value.revision < 1) {
    throw new Error('Invalid Studio artifact')
  }
  if (value.updatedAt !== undefined &&
    (typeof value.updatedAt !== 'number' || !Number.isSafeInteger(value.updatedAt) || Math.abs(value.updatedAt) > 8.64e15)) {
    throw new Error('Invalid Studio artifact date')
  }

  // Project v1 records onto the current model without modifying their text or stored revision.
  const legacy = value.stateId === undefined && value.tagIds === undefined &&
    value.updatedAt === undefined && value.body === undefined
  const artifact = legacy ? { ...value, stateId: DRAFT_STATE_ID, tagIds: [] } : value
  if (!isDraft(artifact)) throw new Error('Invalid Studio artifact')
  return { ...artifact, revision: value.revision, updatedAt: value.updatedAt }
}

function isClassification(value: unknown): value is Classification {
  return isRecord(value) && isId(value.id) && typeof value.name === 'string' && value.name.trim().length > 0
}

function isClassificationList(value: unknown): value is Classification[] {
  return Array.isArray(value) && value.every(isClassification)
    && new Set(value.map(item => item.id)).size === value.length
}

function decodeCatalog(value: unknown): Catalog {
  if (value === undefined) return initialCatalog()
  if (!isRecord(value) || !isClassificationList(value.states) || !isClassificationList(value.tags)) {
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

export function saveArtifact(draft: Draft, expectedRevision: number | null): Promise<Artifact> {
  return transact([ARTIFACTS, SETTINGS], 'readwrite', (tx, result, abort) => {
    if (!isDraft(draft)) throw new Error('Invalid Studio draft')
    readCatalog(tx, abort, catalog => {
      checkReferences(draft, catalog)
      const store = tx.objectStore(ARTIFACTS)
      read(store.get(draft.id), value => {
        const current = value === undefined ? null : decodeArtifact(value)
        if ((current?.revision ?? null) !== expectedRevision) throw new ConflictError()
        if (expectedRevision === Number.MAX_SAFE_INTEGER) throw new RevisionLimitError()

        const artifact: Artifact = {
          ...current,
          ...draft,
          revision: (expectedRevision ?? 0) + 1,
          updatedAt: Date.now(),
        }
        if (draft.body === undefined) delete artifact.body

        // A create must never replace an existing record, even if its payload is identical.
        if (expectedRevision === null) store.add(artifact)
        else store.put(artifact)
        result(artifact)
      }, abort)
    })
  })
}

export function listClassification(): Promise<Catalog> {
  return transact(SETTINGS, 'readonly', (tx, result, abort) => readCatalog(tx, abort, result))
}

export function saveClassification(
  kind: ClassificationKind,
  item: Classification,
  expectedName: string | null,
): Promise<Classification> {
  return transact(SETTINGS, 'readwrite', (tx, result, abort) => {
    if (!isClassification(item)) throw new Error('Invalid Studio classification')
    const next = { id: item.id, name: item.name.trim() }
    readCatalog(tx, abort, catalog => {
      const list = catalog[kind]
      const index = list.findIndex(option => option.id === next.id)
      if ((list[index]?.name ?? null) !== expectedName) throw new ConflictError()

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
