import type { DecodedExchange, JsonObject, JsonValue } from './codec.ts'
import { isEditorialSchema, validateFieldValues, type EditorialSchema } from '../editorial-schema/schema.ts'
import { isTagColor, type TagColor } from '../studio/tagColors'

type Reference = { id: string; name: string; color?: TagColor }
export type ImportTarget = {
  /** Must be read again within the write transaction. */
  exists: boolean
  states: readonly Reference[]
  tags: readonly Reference[]
  schemas?: readonly EditorialSchema[]
  standardCatalogs?: Readonly<Record<'category' | 'channel' | 'format', readonly Reference[]>>
}
export type ImportTemporal = {
  Instant: { from: (value: string) => { epochMilliseconds: number; toString: (options: { fractionalSecondDigits: number }) => string } }
  PlainDate: { from: (value: string) => { toString: () => string } }
}
export type PreparedImport = {
  id: string; title: string; content: string; stateId: string; tagIds: string[]
  body?: { version: 1; document: JsonObject }
  createdAt?: number; updatedAt?: number; dueDate?: string
  schemaId?: string; schemaValues?: Record<string, unknown>
  standardValues?: Partial<Record<'summary' | 'objective' | 'audience' | 'category' | 'channel' | 'format', string>>
}
export type ImportDecision =
  | { status: 'ready'; value: PreparedImport; omitted: string[] }
  | { status: 'rejected'; reason: string }

const supported = ['title', 'body', 'status', 'tags', 'createdAt', 'updatedAt', 'dueDate', 'summary', 'objective', 'audience', 'category', 'channel', 'format']
const schemaId = 'content-deck.editorial'
const record = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const keys = (value: Record<string, unknown>, expected: string[]) =>
  Object.keys(value).length === expected.length && expected.every(key => Object.hasOwn(value, key))
const reject = (reason: string): ImportDecision => ({ status: 'rejected', reason })

/**
 * Pure per-item semantic validation. Call again with transaction-current target data
 * immediately before store.add. A ready result is not a write or a reservation.
 */
export function prepareImportItem(input: {
  decoded: DecodedExchange
  sourceIndex: number
  target: ImportTarget
  temporal?: ImportTemporal
  /** Validate full Studio document and return its canonical text projection. */
  projectBody?: (document: JsonObject) => string | null
}): ImportDecision {
  const { decoded, target } = input
  if (target.exists) return reject('Identidade já existe; nenhum conteúdo foi sobrescrito.')
  const schemas = decoded.schemas
  if (!schemas.every(isEditorialSchema) || new Set(schemas.map(schema => schema.id)).size !== schemas.length) return reject('Definição de schema inválida ou duplicada.')
  const position = decoded.acceptedIndexes.indexOf(input.sourceIndex)
  if (position < 0 || !decoded.items[position]) return reject('Item não passou pela validação estrutural.')
  const item = decoded.items[position]
  const sourceSchema = schemas.find(schema => schema.id === item.schema.id)
  if (!sourceSchema || sourceSchema.version !== item.schema.version) return reject('Definição ou versão do schema ausente.')
  const destinationSchema = item.schema.id === schemaId
    ? { id: schemaId, version: 1, label: 'Conteúdo editorial', fields: [] }
    : input.target.schemas?.find(schema => schema.id === item.schema.id)
  if (!destinationSchema || !isEditorialSchema(destinationSchema) || destinationSchema.version !== sourceSchema.version || destinationSchema.label !== sourceSchema.label) return reject('Schema de destino ausente ou incompatível.')
  const canonical = (value: unknown): unknown => Array.isArray(value) ? value.map(canonical)
    : record(value) ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([key, val]) => [key, canonical(val)])) : value
  if (JSON.stringify(canonical(sourceSchema)) !== JSON.stringify(canonical(destinationSchema))) {
    return reject('Definição de campo incompatível com o schema de destino.')
  }
  if (decoded.selection.some(field => !supported.includes(field) && !schemas.some(schema => schema.fields.some(definition => definition.id === field)))) return reject('Arquivo contém campo não suportado.')
  if (Object.keys(item.values).some(field => !supported.includes(field) && !sourceSchema.fields.some(definition => definition.id === field))) return reject('Valor sem definição de campo no schema.')
  if (Object.keys(decoded.catalogs).some(key => !['states', 'tags', 'category', 'channel', 'format'].includes(key))) return reject('Catálogo não suportado.')
  function lookup(source: JsonValue | undefined, destination: readonly Reference[], selected: boolean, allowColor = false): Map<string, Reference> | null {
    if (!selected) return source === undefined ? new Map() : null
    if (!Array.isArray(source)) return null
    const map = new Map<string, Reference>()
    const seen = new Set<string>()
    const destinationMap = new Map<string, Reference>()
    for (const value of destination) {
      if (!value || typeof value.id !== 'string' || !value.id || typeof value.name !== 'string' || !value.name.trim() || destinationMap.has(value.id)) return null
      destinationMap.set(value.id, value)
    }
    for (const value of source) {
      if (!record(value) || Object.keys(value).some(key => key !== 'id' && key !== 'name' && !(allowColor && key === 'color')) || typeof value.id !== 'string' || !value.id ||
          typeof value.name !== 'string' || !value.name.trim() || seen.has(value.id) || (value.color !== undefined && (!allowColor || !isTagColor(value.color)))) return null
      seen.add(value.id)
      // No automatic classification creation or overwriting, including renamed IDs.
      const destinationValue = destinationMap.get(value.id)
      if (destinationValue?.name === value.name && (value.color === undefined || destinationValue.color === value.color)) map.set(value.id, destinationValue)
    }
    return map
  }
  const states = lookup(decoded.catalogs.states, target.states, decoded.selection.includes('status') || decoded.catalogs.states !== undefined)
  const tags = lookup(decoded.catalogs.tags, target.tags, decoded.selection.includes('tags') || decoded.catalogs.tags !== undefined, true)
  if (!states || !tags) return reject('Catálogo ausente, ambíguo ou diferente do destino.')
  const values = item.values
  const value: PreparedImport = { id: item.sourceId, title: '', content: '', stateId: 'draft', tagIds: [] }
  const customValues: Record<string, unknown> = Object.fromEntries(
    sourceSchema.fields.filter(field => Object.hasOwn(values, field.id)).map(field => [field.id, values[field.id]]),
  )
  if (sourceSchema.id !== schemaId) {
    const context = {
      classifications: { states: [...states.keys()], tags: [...tags.keys()] },
      civilDate: (text: string) => { try { return !!input.temporal && input.temporal.PlainDate.from(text).toString() === text } catch { return false } },
      instant: (text: string) => { try { return !!input.temporal && input.temporal.Instant.from(text).toString({ fractionalSecondDigits: 3 }) === text } catch { return false } },
    }
    if (!validateFieldValues(sourceSchema, customValues, context).canSave) return reject('Valor personalizado inválido ou não verificável.')
    value.schemaId = sourceSchema.id
    value.schemaValues = customValues
  }
  if (!target.states.some(state => state.id === 'draft')) return reject('Estado Rascunho indisponível no destino.')
  const omitted = [...supported, ...sourceSchema.fields.map(field => field.id)].filter(field => !decoded.selection.includes(field))
  if (decoded.selection.includes('title')) {
    if (typeof values.title !== 'string') return reject('Título selecionado inválido ou ausente.')
    value.title = values.title
  }
  if (decoded.selection.includes('body')) {
    const body = values.body
    if (!record(body)) return reject('Corpo selecionado inválido ou ausente.')
    if (body.kind === 'plain' && keys(body, ['kind', 'text']) && typeof body.text === 'string') value.content = body.text
    else if (body.kind === 'structured' && keys(body, ['kind', 'version', 'document']) && body.version === 1 && record(body.document)) {
      let projection: string | null = null
      try { projection = input.projectBody?.(body.document as JsonObject) ?? null } catch { /* invalid body */ }
      if (typeof projection !== 'string') return reject('Corpo formatado inválido ou não verificável.')
      value.body = { version: 1, document: body.document as JsonObject }
      value.content = projection
    } else return reject('Corpo inválido ou versão não suportada.')
  }
  if (decoded.selection.includes('status')) {
    if (typeof values.status !== 'string' || !states.has(values.status)) return reject('Estado inválido ou ausente.')
    value.stateId = values.status
  }
  if (decoded.selection.includes('tags') && values.tags !== undefined) {
    if (!Array.isArray(values.tags) || values.tags.some(id => typeof id !== 'string' || !tags.has(id)) ||
        new Set(values.tags).size !== values.tags.length) return reject('Tags inválidas.')
    value.tagIds = values.tags as string[]
  }
  const standardValues: NonNullable<PreparedImport['standardValues']> = {}
  for (const field of ['summary', 'objective', 'audience', 'category', 'channel', 'format'] as const) {
    const entry = values[field]
    if (entry === undefined) continue
    if (typeof entry !== 'string') return reject('Valor editorial inválido.')
    if (field === 'category' || field === 'channel' || field === 'format') {
      const catalog = lookup(decoded.catalogs[field], target.standardCatalogs?.[field] ?? [], true)
      if (!catalog?.has(entry)) return reject('Classificação editorial ausente ou conflitante.')
    }
    standardValues[field] = entry
  }
  if (Object.keys(standardValues).length) value.standardValues = standardValues
  for (const field of ['createdAt', 'updatedAt'] as const) {
    const timestamp = values[field]
    if (timestamp === undefined) continue
    if (typeof timestamp !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(timestamp) || !input.temporal) return reject('Instante inválido ou Temporal indisponível.')
    try {
      const instant = input.temporal.Instant.from(timestamp)
      if (!Number.isSafeInteger(instant.epochMilliseconds) || instant.toString({ fractionalSecondDigits: 3 }) !== timestamp) return reject('Instante não representável sem perda.')
      value[field] = instant.epochMilliseconds
    } catch { return reject('Instante inválido.') }
  }
  if (values.dueDate !== undefined) {
    if (typeof values.dueDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(values.dueDate) || !input.temporal) return reject('Prazo inválido ou Temporal indisponível.')
    try {
      if (input.temporal.PlainDate.from(values.dueDate).toString() !== values.dueDate) return reject('Prazo inválido.')
      value.dueDate = values.dueDate
    } catch { return reject('Prazo inválido.') }
  }
  if (value.schemaId && value.stateId === 'ready') {
    const result = validateFieldValues(destinationSchema, customValues, {
      classifications: { states: [...states.keys()], tags: [...tags.keys()] },
      civilDate: text => { try { return !!input.temporal && input.temporal.PlainDate.from(text).toString() === text } catch { return false } },
      instant: text => { try { return !!input.temporal && input.temporal.Instant.from(text).toString({ fractionalSecondDigits: 3 }) === text } catch { return false } },
    })
    if (!result.canMarkReady) return reject('Campos obrigatórios ausentes ou inválidos para o estado Pronto.')
  }
  return { status: 'ready', value, omitted }
}
