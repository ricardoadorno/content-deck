/** Pure editorial schema contracts. Persistence and editor integration belong to Studio. */
export const EDITORIAL_SCHEMA_ID = 'content-deck.editorial'

export type FieldType = 'shortText' | 'longText' | 'number' | 'boolean' | 'date' | 'instant'
  | 'singleOption' | 'multipleOptions' | 'classification'

export type Option = { id: string; label: string }
export type FieldDefinition = {
  id: string
  label: string
  type: FieldType
  required: boolean
  options?: Option[]
  /** Classification catalog identity, supplied and resolved by the caller. */
  catalogId?: string
}
export type EditorialSchema = {
  id: string
  version: number
  label: string
  fields: FieldDefinition[]
}
export type Issue = {
  fieldId: string
  code: 'unknown-field' | 'missing-required' | 'empty-required' | 'invalid-value' | 'unavailable-validator'
}

// Stable keys of the default schema are reserved even though they are handled by
// Studio and are not part of the user-defined field value map.
export const STANDARD_FIELD_DEFINITIONS = [
  { id: 'title', label: 'Título', type: 'shortText', cardinality: 'one' },
  { id: 'body', label: 'Conteúdo', type: 'formattedText', cardinality: 'one' },
  { id: 'status', label: 'Estado', type: 'stateRef', cardinality: 'one' },
  { id: 'tags', label: 'Tags', type: 'tagRef', cardinality: 'many' },
  { id: 'category', label: 'Categoria', type: 'categoryRef', cardinality: 'optional' },
  { id: 'summary', label: 'Resumo', type: 'longText', cardinality: 'optional' },
  { id: 'objective', label: 'Objetivo', type: 'shortText', cardinality: 'optional' },
  { id: 'audience', label: 'Público', type: 'shortText', cardinality: 'optional' },
  { id: 'channel', label: 'Canal', type: 'channelRef', cardinality: 'optional' },
  { id: 'format', label: 'Formato', type: 'formatRef', cardinality: 'optional' },
  { id: 'createdAt', label: 'Criação', type: 'instant', cardinality: 'optional' },
  { id: 'updatedAt', label: 'Última edição', type: 'instant', cardinality: 'optional' },
  { id: 'dueDate', label: 'Prazo de publicação', type: 'date', cardinality: 'optional' },
] as const
export const STANDARD_FIELDS = STANDARD_FIELD_DEFINITIONS.map(field => field.id)

export const DEFAULT_SCHEMA: EditorialSchema = {
  id: EDITORIAL_SCHEMA_ID,
  version: 1,
  label: 'Conteúdo editorial',
  fields: [],
}

const types = new Set<FieldType>([
  'shortText', 'longText', 'number', 'boolean', 'date', 'instant',
  'singleOption', 'multipleOptions', 'classification',
])
// Studio identity and revision are infrastructure metadata, not editorial fields.
const reserved = new Set<string>([...STANDARD_FIELDS, 'id', 'revision'])
const record = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
const id = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0
const allowedKeys = (value: Record<string, unknown>, keys: string[]) => Object.keys(value).every(key => keys.includes(key))

/** Keep an invalid textual draft rather than silently rounding its decimal value. */
export function parseNumberDraft(input: string): number | string {
  const canonical = (token: string): string | null => {
    const match = /^(-?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(token)
    if (!match || (match[4] ?? '').replace(/^[+-]?0*/, '').length > 6) return null
    let exponent = Number(match[4] ?? 0) - (match[3]?.length ?? 0)
    let digits = (match[2] + (match[3] ?? '')).replace(/^0+/, '')
    if (!digits) return match[1] ? '-0' : '0'
    const trailing = /0+$/.exec(digits)?.[0].length ?? 0
    if (trailing) { digits = digits.slice(0, -trailing); exponent += trailing }
    return `${match[1]}${digits}e${exponent}`
  }
  const value = Number(input)
  const original = canonical(input)
  return original !== null && Number.isFinite(value) && original === canonical(String(value)) ? value : input
}

/** Validate definitions from untrusted storage before using their values. */
export function isEditorialSchema(value: unknown): value is EditorialSchema {
  if (!record(value) || !allowedKeys(value, ['id', 'version', 'label', 'fields'])
    || !id(value.id) || !id(value.label) || !Number.isSafeInteger(value.version)
    || (value.version as number) < 1 || !Array.isArray(value.fields)) return false
  const seen = new Set<string>()
  for (const field of value.fields) {
    if (!record(field) || !allowedKeys(field, ['id', 'label', 'type', 'required', 'options', 'catalogId'])
      || !id(field.id) || reserved.has(field.id) || seen.has(field.id) || !id(field.label)
      || typeof field.type !== 'string' || !types.has(field.type as FieldType)
      || typeof field.required !== 'boolean') return false
    seen.add(field.id)
    const optionField = field.type === 'singleOption' || field.type === 'multipleOptions'
    if (optionField) {
      if (!Array.isArray(field.options) || field.catalogId !== undefined) return false
      const optionIds = new Set<string>()
      for (const option of field.options) {
        if (!record(option) || !allowedKeys(option, ['id', 'label']) || !id(option.id)
          || !id(option.label) || optionIds.has(option.id)) return false
        optionIds.add(option.id)
      }
    } else if (field.options !== undefined) return false
    if (field.type === 'classification' ? !id(field.catalogId) : field.catalogId !== undefined) return false
  }
  return true
}

/** Temporal validators must use the project Temporal/polyfill contract; no Date fallback. */
export type ValueContext = {
  civilDate?: (value: string) => boolean
  instant?: (value: string) => boolean
  classifications?: Readonly<Record<string, readonly string[]>>
}
export type Validation = { issues: Issue[]; canSave: boolean; canMarkReady: boolean }

/** Empty strings/arrays, false and zero remain explicit values, not absence. */
export function validateFieldValues(
  schema: EditorialSchema,
  values: Readonly<Record<string, unknown>>,
  context: ValueContext = {},
): Validation {
  if (!isEditorialSchema(schema) || !record(values)) throw new TypeError('Invalid editorial schema or values')
  const issues: Issue[] = []
  const fields = new Map(schema.fields.map(field => [field.id, field]))
  for (const key of Object.keys(values)) {
    if (!fields.has(key)) issues.push({ fieldId: key, code: 'unknown-field' })
  }
  for (const field of schema.fields) {
    const present = Object.prototype.hasOwnProperty.call(values, field.id)
    if (!present) {
      if (field.required) issues.push({ fieldId: field.id, code: 'missing-required' })
      continue
    }
    const value = values[field.id]
    if (field.required && (typeof value === 'string' && value.trim() === '' || Array.isArray(value) && value.length === 0)) {
      issues.push({ fieldId: field.id, code: 'empty-required' })
      // Empty option/reference values still need their type validated below.
    }
    let valid = false
    let unavailable = false
    switch (field.type) {
      case 'shortText': case 'longText': valid = typeof value === 'string'; break
      case 'number': valid = typeof value === 'number' && Number.isFinite(value); break
      case 'boolean': valid = typeof value === 'boolean'; break
      case 'date': case 'instant': {
        const validator = field.type === 'date' ? context.civilDate : context.instant
        unavailable = typeof value === 'string' && !validator
        if (typeof value === 'string' && validator) {
          try { valid = validator(value) } catch { valid = false }
        }
        break
      }
      case 'singleOption': valid = typeof value === 'string' && field.options!.some(option => option.id === value); break
      case 'multipleOptions':
        valid = Array.isArray(value) && value.every(item => typeof item === 'string' && field.options!.some(option => option.id === item))
          && new Set(value).size === value.length
        break
      case 'classification': {
        const catalogs = context.classifications
        const candidate = catalogs && Object.hasOwn(catalogs, field.catalogId!) ? catalogs[field.catalogId!] : undefined
        const catalog = Array.isArray(candidate) ? candidate : undefined
        unavailable = typeof value === 'string' && !catalog
        valid = typeof value === 'string' && !!catalog && catalog.includes(value)
        break
      }
    }
    if (!valid) issues.push({ fieldId: field.id, code: unavailable ? 'unavailable-validator' : 'invalid-value' })
  }
  return {
    issues,
    // Required fields are warnings while a draft is being saved.
    canSave: !issues.some(issue => issue.code !== 'missing-required' && issue.code !== 'empty-required'),
    canMarkReady: issues.length === 0,
  }
}
