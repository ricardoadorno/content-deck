import { encodeExchange, ExchangeFormatError, type JsonObject, type JsonValue } from './codec.ts'
import { isEditorialSchema, validateFieldValues, type EditorialSchema, type FieldDefinition } from '../editorial-schema/schema.ts'
import { isTagColor, type TagColor } from '../studio/tagColors'

type Classification = { id: string; name: string; color?: TagColor }
export type ConfirmedPiece = {
  id: string; title: string; content: string; stateId: string; tagIds: string[]
  body?: { version: number; document: Record<string, unknown> }
  createdAt?: number; updatedAt?: number; dueDate?: string
  schemaId?: string; schemaValues?: Record<string, unknown>; standardValues?: Partial<Record<'summary' | 'objective' | 'audience' | 'category' | 'channel' | 'format', string>>
}
export type ConfirmedSnapshot = { pieces: readonly ConfirmedPiece[]; catalog: { states: readonly Classification[]; tags: readonly Classification[] }; standardCatalogs?: Readonly<Record<'category' | 'channel' | 'format', readonly Classification[]>>; schemas?: readonly EditorialSchema[] }
export type TemporalAdapter = {
  Instant: {
    fromEpochMilliseconds: (value: number) => { epochMilliseconds: number; toString: (options: { fractionalSecondDigits: number }) => string }
    /** Must reject precision finer than milliseconds, rather than round it. */
    from?: (value: string) => { epochMilliseconds: number; toString: (options: { fractionalSecondDigits: number }) => string }
  }
  PlainDate: { from: (value: string) => { toString: () => string } }
}
export type ExportField = 'title' | 'body' | 'status' | 'tags' | 'createdAt' | 'updatedAt' | 'dueDate'
const fields = new Set<string>(['title', 'body', 'status', 'tags', 'createdAt', 'updatedAt', 'dueDate', 'summary', 'objective', 'audience', 'category', 'channel', 'format'])
const defaultSchema = { id: 'content-deck.editorial', version: 1, label: 'Conteúdo editorial', fields: [] }

function fail(message: string): never { throw new ExchangeFormatError(message) }
function catalogIndex(list: readonly Classification[], allowColor = false): Map<string, Classification> {
  const map = new Map<string, Classification>()
  for (const item of list) {
    if (!item || typeof item.id !== 'string' || !item.id || typeof item.name !== 'string' || !item.name.trim() || map.has(item.id) || (item.color !== undefined && (!allowColor || !isTagColor(item.color)))) {
      fail('Catálogo inválido ou ambíguo')
    }
    // Do not export any extra properties supplied by storage.
    map.set(item.id, { id: item.id, name: item.name, ...(item.color === undefined ? {} : { color: item.color }) })
  }
  return map
}

/** Caller must provide a consistent, confirmed snapshot; no storage is read here. */
export function projectConfirmedSnapshot(input: {
  snapshot: ConfirmedSnapshot
  itemIds: readonly string[]
  selection: readonly string[]
  temporal?: TemporalAdapter
  /** Validate full Studio body version/document and verify its projection equals content. */
  validateBody?: (body: NonNullable<ConfirmedPiece['body']>, content: string) => boolean
}): string {
  if (!input.itemIds.length || new Set(input.itemIds).size !== input.itemIds.length ||
      !input.selection.length || new Set(input.selection).size !== input.selection.length ||
      input.selection.some(field => typeof field !== 'string' || !field)) fail('Seleção inválida ou campo não suportado')
  const pieces = new Map<string, ConfirmedPiece>()
  for (const item of input.snapshot.pieces) {
    if (!item || typeof item.id !== 'string' || !item.id || pieces.has(item.id)) fail('Peças com identidade inválida ou duplicada')
    pieces.set(item.id, item)
  }
  const states = catalogIndex(input.snapshot.catalog.states)
  const tags = catalogIndex(input.snapshot.catalog.tags, true)
  const standardCatalogs = {
    category: catalogIndex(input.snapshot.standardCatalogs?.category ?? []),
    channel: catalogIndex(input.snapshot.standardCatalogs?.channel ?? []),
    format: catalogIndex(input.snapshot.standardCatalogs?.format ?? []),
  }
  const usedStandard = { category: new Map<string, Classification>(), channel: new Map<string, Classification>(), format: new Map<string, Classification>() }
  const schemaMap = new Map<string, EditorialSchema>()
  for (const schema of input.snapshot.schemas ?? []) {
    if (!isEditorialSchema(schema) || schemaMap.has(schema.id)) fail('Schema inválido ou duplicado')
    schemaMap.set(schema.id, schema)
  }
  const selectedSchemas = input.itemIds.map(id => {
    const item = pieces.get(id)
    if (!item) return fail('Peça selecionada não encontrada')
    if (item.schemaId === undefined || item.schemaId === defaultSchema.id) return defaultSchema
    const schema = schemaMap.get(item.schemaId)
    if (!schema) return fail('Schema personalizado ausente ou inválido')
    return schema
  })
  if (input.selection.some(field => !fields.has(field) && !selectedSchemas.some(schema => schema.fields.some(definition => definition.id === field)))) {
    fail('Seleção contém campo não suportado')
  }
  const usedStates = new Map<string, Classification>()
  const usedTags = new Map<string, Classification>()
  function instant(value: number): string {
    if (!input.temporal) return fail('Temporal indisponível para exportar datas')
    if (!Number.isSafeInteger(value)) return fail('Instante incompatível com a exportação')
    try {
      const parsed = input.temporal.Instant.fromEpochMilliseconds(value)
      const serialized = parsed.toString({ fractionalSecondDigits: 3 })
      if (parsed.epochMilliseconds !== value || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(serialized)) return fail('Instante fora do perfil de exportação')
      return serialized
    } catch { return fail('Instante incompatível com a exportação') }
  }
  function date(value: string): string {
    if (!input.temporal) return fail('Temporal indisponível para exportar datas')
    try {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || input.temporal.PlainDate.from(value).toString() !== value) return fail('Prazo inválido')
      return value
    } catch { return fail('Prazo inválido') }
  }
  function customInstant(value: string): string {
    if (!input.temporal?.Instant.from) return fail('Temporal indisponível para instante personalizado')
    try {
      const instant = input.temporal.Instant.from(value)
      const serialized = instant.toString({ fractionalSecondDigits: 3 })
      if (!Number.isSafeInteger(instant.epochMilliseconds) || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(serialized)) return fail('Instante personalizado fora do perfil')
      return serialized
    } catch { return fail('Instante personalizado inválido ou com precisão não representável') }
  }
  const usedSchemas = new Map<string, JsonObject>()
  const result = input.itemIds.map((id, index) => {
    const item = pieces.get(id)
    if (!item) return fail('Peça selecionada não encontrada')
    const schema = selectedSchemas[index]
    const selectedDefinitions = schema.fields.filter(field => input.selection.includes(field.id))
    usedSchemas.set(schema.id, { id: schema.id, version: schema.version, label: schema.label,
      fields: schema.fields.map(field => field as unknown as JsonValue) })
    // Field IDs come from user-defined schemas and may include "__proto__".
    const values: JsonObject = Object.create(null) as JsonObject
    for (const field of input.selection) {
      switch (field) {
        case 'title':
          if (typeof item.title !== 'string') return fail('Título inválido')
          values.title = item.title; break
        case 'body':
          if (typeof item.content !== 'string') return fail('Conteúdo inválido')
          if (item.body === undefined) values.body = { kind: 'plain', text: item.content }
          else {
            if (item.body.version !== 1 || !input.validateBody || !input.validateBody(item.body, item.content)) return fail('Corpo formatado incompatível ou não verificável')
            values.body = { kind: 'structured', version: 1, document: item.body.document as JsonValue }
          }
          break
        case 'status': {
          const state = states.get(item.stateId)
          if (!state) return fail('Estado sem referência válida')
          usedStates.set(state.id, state); values.status = state.id; break
        }
        case 'tags':
          if (!Array.isArray(item.tagIds) || new Set(item.tagIds).size !== item.tagIds.length) return fail('Tags inválidas')
          for (const tagId of item.tagIds) {
            const tag = tags.get(tagId)
            if (!tag) return fail('Tag sem referência válida')
            usedTags.set(tag.id, tag)
          }
          values.tags = [...item.tagIds]; break
        case 'createdAt': if (item.createdAt !== undefined) values.createdAt = instant(item.createdAt); break
        case 'updatedAt': if (item.updatedAt !== undefined) values.updatedAt = instant(item.updatedAt); break
        case 'dueDate': if (item.dueDate !== undefined) values.dueDate = date(item.dueDate); break
        case 'summary': case 'objective': case 'audience': case 'category': case 'channel': case 'format': {
          const selected = item.standardValues?.[field]
          if (selected === undefined) break
          if (typeof selected !== 'string') return fail('Valor editorial inválido')
          if (field === 'category' || field === 'channel' || field === 'format') {
            const reference = standardCatalogs[field].get(selected)
            if (!reference) return fail('Classificação editorial sem referência válida')
            usedStandard[field].set(reference.id, reference)
          }
          values[field] = selected; break
        }
        default: {
          const definition = selectedDefinitions.find(candidate => candidate.id === field)
          if (!definition || !Object.hasOwn(item.schemaValues ?? {}, field)) break
          const selected = item.schemaValues![field]
          if (definition.type === 'classification') {
            const list = definition.catalogId === 'states' ? states : definition.catalogId === 'tags' ? tags : null
            if (!list || typeof selected !== 'string') return fail('Classificação personalizada não suportada')
            const reference = list.get(selected)
            if (!reference) return fail('Classificação personalizada sem referência válida')
            ;(definition.catalogId === 'states' ? usedStates : usedTags).set(reference.id, reference)
          }
          const reduced: EditorialSchema = { ...schema, fields: [definition as FieldDefinition] }
          const validation = validateFieldValues(reduced, { [field]: selected }, {
            classifications: { states: [...states.keys()], tags: [...tags.keys()] },
            civilDate: text => { try { return date(text) === text } catch { return false } },
            instant: text => { try { customInstant(text); return true } catch { return false } },
          })
          if (!validation.canSave) return fail('Valor de campo personalizado inválido ou não verificável')
          values[field] = definition.type === 'instant' ? customInstant(selected as string) : selected as JsonValue
        }
      }
    }
    return { sourceId: item.id, schema: { id: schema.id, version: schema.version }, values }
  })
  const catalogs: JsonObject = {}
  if (input.selection.includes('status') || usedStates.size) catalogs.states = [...usedStates.values()]
  if (input.selection.includes('tags') || usedTags.size) catalogs.tags = [...usedTags.values()]
  for (const field of ['category', 'channel', 'format'] as const) if (input.selection.includes(field)) catalogs[field] = [...usedStandard[field].values()]
  return encodeExchange({ selection: [...input.selection], schemas: [...usedSchemas.values()], catalogs, items: result })
}
