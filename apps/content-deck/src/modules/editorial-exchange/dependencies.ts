import { isEditorialSchema, type EditorialSchema } from '../editorial-schema/schema'
import type { DecodedExchange } from './codec'
import { isTagColor, type TagColor } from '../studio/tagColors'

type Entry = { id: string; name: string; color?: TagColor }
type Kind = 'states' | 'tags' | 'category' | 'channel' | 'format'
type Catalogs = Record<Kind, readonly Entry[]>
type Dependencies = { schemas: readonly EditorialSchema[]; catalogs: Catalogs }
type Result = { ok: true; value: Dependencies; created: string[] } | { ok: false; reason: string }
const failure = (reason: string): Result => ({ ok: false, reason })
const canonical = (value: unknown): unknown => Array.isArray(value) ? value.map(canonical)
  : value !== null && typeof value === 'object' ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([key, item]) => [key, canonical(item)])) : value

/** Plan per-item dependencies. Call against fresh state inside the same write transaction. */
export function planDependencies(decoded: DecodedExchange, index: number, current: Dependencies): Result {
  const item = decoded.items[decoded.acceptedIndexes.indexOf(index)]
  if (!item) return failure('Item inválido.')
  const schemas = decoded.schemas.filter(schema => schema.id === item.schema.id)
  if (schemas.length !== 1 || !isEditorialSchema(schemas[0]) || schemas[0].version !== item.schema.version) return failure('Schema de origem inválido.')
  const sourceSchema = schemas[0]
  const existing = current.schemas.find(schema => schema.id === sourceSchema.id)
  if (existing && JSON.stringify(canonical(existing)) !== JSON.stringify(canonical(sourceSchema))) return failure('Schema de destino conflita com o arquivo.')
  if (!existing && sourceSchema.id === 'content-deck.editorial') return failure('Schema padrão ausente.')
  const created: string[] = []
  const updatedSchemas = existing ? [...current.schemas] : [...current.schemas, sourceSchema]
  if (!existing) created.push(`schema ${sourceSchema.label}`)
  const updated = Object.fromEntries((['states', 'tags', 'category', 'channel', 'format'] as const).map(kind => [kind, [...current.catalogs[kind]]])) as Record<Kind, Entry[]>
  const required: Record<Kind, string[]> = { states: [], tags: [], category: [], channel: [], format: [] }
  if (typeof item.values.status === 'string') required.states.push(item.values.status)
  if (Array.isArray(item.values.tags)) for (const id of item.values.tags) if (typeof id === 'string') required.tags.push(id)
  for (const kind of ['category', 'channel', 'format'] as const) if (typeof item.values[kind] === 'string') required[kind].push(item.values[kind] as string)
  for (const field of sourceSchema.fields) {
    if (field.type !== 'classification' || !Object.hasOwn(item.values, field.id)) continue
    if (field.catalogId !== 'states' && field.catalogId !== 'tags') return failure('Catálogo personalizado não suportado.')
    const id = item.values[field.id]
    if (typeof id !== 'string') return failure('Classificação inválida.')
    required[field.catalogId].push(id)
  }
  for (const kind of Object.keys(required) as Kind[]) {
    const ids = new Set(required[kind])
    if (!ids.size) continue
    const source = decoded.catalogs[kind]
    if (!Array.isArray(source)) return failure('Catálogo de origem ausente.')
    for (const id of ids) {
      const found = source.filter(entry => entry && typeof entry === 'object' && !Array.isArray(entry) && entry.id === id)
      if (found.length !== 1 || typeof found[0] !== 'object' || !found[0] || Array.isArray(found[0]) ||
          Object.keys(found[0]).some(key => key !== 'id' && key !== 'name' && !(kind === 'tags' && key === 'color')) ||
          typeof found[0].name !== 'string' || !found[0].name.trim() ||
          (found[0].color !== undefined && (kind !== 'tags' || !isTagColor(found[0].color)))) return failure('Referência de origem inválida ou ambígua.')
      const name = found[0].name
      const color = isTagColor(found[0].color) ? found[0].color : undefined
      const matches = updated[kind].filter(entry => entry.id === id)
      if (matches.length > 1 || matches.length === 1 && (matches[0].name !== name || (color !== undefined && matches[0].color !== color))) return failure('Classificação de destino conflita com o arquivo.')
      if (!matches.length) { updated[kind].push({ id, name, ...(color === undefined ? {} : { color }) }); created.push(`${kind}: ${name}`) }
    }
  }
  return { ok: true, value: { schemas: updatedSchemas, catalogs: updated }, created }
}
