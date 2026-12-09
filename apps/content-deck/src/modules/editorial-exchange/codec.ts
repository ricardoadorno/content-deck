/** A structural codec only. Semantic validation and persistence belong to the Studio. */
export type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue }
export type JsonObject = { [key: string]: JsonValue }
export type ExchangeItem = { sourceId: string; schema: { id: string; version: number }; values: JsonObject }
export type ExchangeEnvelope = {
  format: 'content-deck.editorial'
  version: 1
  selection: string[]
  schemas: JsonObject[]
  catalogs: JsonObject
  items: ExchangeItem[]
}

export const EXCHANGE_LIMITS = { bytes: 10 * 1024 * 1024, items: 1000, depth: 64, nodes: 100_000 } as const

export class ExchangeFormatError extends Error {
  constructor(message: string) { super(message); this.name = 'ExchangeFormatError' }
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
const isId = (value: unknown): value is string => typeof value === 'string' && value.length > 0
const exactKeys = (value: Record<string, unknown>, keys: string[]) =>
  Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key))

function validateTree(root: unknown): void {
  const stack: { value: unknown; depth: number }[] = [{ value: root, depth: 0 }]
  let nodes = 0
  while (stack.length) {
    const { value, depth } = stack.pop()!
    if (++nodes > EXCHANGE_LIMITS.nodes || depth > EXCHANGE_LIMITS.depth) throw new ExchangeFormatError('Limite estrutural excedido')
    if (value === null || typeof value === 'string' || typeof value === 'boolean') continue
    if (typeof value === 'number' && Number.isFinite(value) && !Object.is(value, -0)) continue
    if (Array.isArray(value)) {
      for (const child of value) stack.push({ value: child, depth: depth + 1 })
    } else if (isObject(value) && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null)) {
      for (const child of Object.values(value)) stack.push({ value: child, depth: depth + 1 })
    } else throw new ExchangeFormatError('Valor JSON inválido')
  }
}

// Canonical decimal form lets us compare the original token with the shortest
// decimal JS can emit. Reject numbers whose decimal value would change.
function decimalForm(token: string): string {
  const match = /^(-?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(token)
  if (!match) throw new ExchangeFormatError('Número inválido')
  const exponentText = match[4] ?? '0'
  if (exponentText.replace(/^[+-]?0*/, '').length > 6) throw new ExchangeFormatError('Expoente excede o limite')
  let exponent = Number(exponentText) - (match[3]?.length ?? 0)
  let digits = (match[2] + (match[3] ?? '')).replace(/^0+/, '')
  if (!digits) return match[1] ? '-0' : '0'
  const trailing = /0+$/.exec(digits)?.[0].length ?? 0
  if (trailing) { digits = digits.slice(0, -trailing); exponent += trailing }
  return `${match[1]}${digits}e${exponent}`
}

/** Check duplicates and decimal precision before JSON.parse can discard them. */
function validateJsonLexemes(json: string): void {
  let position = 0
  let nodes = 0
  const numberPattern = /-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/y
  const fail = (): never => { throw new ExchangeFormatError('JSON inválido ou ambíguo') }
  const whitespace = () => { while (position < json.length && /[\x20\t\r\n]/.test(json[position])) position++ }
  function string(): string {
    if (json[position++] !== '"') return fail()
    const start = position - 1
    while (position < json.length) {
      const char = json[position++]
      if (char === '"') {
        try { return JSON.parse(json.slice(start, position)) as string } catch { return fail() }
      }
      if (char === '\\') {
        if (position >= json.length) return fail()
        position++
      } else if (char.charCodeAt(0) < 0x20) return fail()
    }
    return fail()
  }
  function value(depth: number): void {
    if (++nodes > EXCHANGE_LIMITS.nodes || depth > EXCHANGE_LIMITS.depth) return fail()
    whitespace()
    const char = json[position]
    if (char === '"') { string(); return }
    if (char === '{') {
      position++; whitespace()
      const keys = new Set<string>()
      if (json[position] === '}') { position++; return }
      while (true) {
        whitespace()
        const key = string()
        if (keys.has(key)) return fail()
        keys.add(key); whitespace()
        if (json[position++] !== ':') return fail()
        value(depth + 1); whitespace()
        const next = json[position++]
        if (next === '}') return
        if (next !== ',') return fail()
      }
    }
    if (char === '[') {
      position++; whitespace()
      if (json[position] === ']') { position++; return }
      while (true) {
        value(depth + 1); whitespace()
        const next = json[position++]
        if (next === ']') return
        if (next !== ',') return fail()
      }
    }
    for (const literal of ['true', 'false', 'null']) {
      if (json.startsWith(literal, position)) { position += literal.length; return }
    }
    numberPattern.lastIndex = position
    const match = numberPattern.exec(json)
    if (!match) return fail()
    position = numberPattern.lastIndex
    const numeric = Number(match[0])
    if (!Number.isFinite(numeric) || decimalForm(match[0]) !== decimalForm(JSON.stringify(numeric))) return fail()
  }
  value(0); whitespace()
  if (position !== json.length) fail()
}

type ItemFailure = { index: number; reason: 'invalid-item' | 'duplicate-source-id' }
export type DecodedExchange = ExchangeEnvelope & { acceptedIndexes: number[]; rejectedItems: ItemFailure[] }

function validateEnvelope(value: unknown): DecodedExchange {
  validateTree(value)
  if (!isObject(value) || !exactKeys(value, ['format', 'version', 'selection', 'schemas', 'catalogs', 'items']) ||
      value.format !== 'content-deck.editorial' || value.version !== 1 ||
      !Array.isArray(value.selection) || !value.selection.every(isId) ||
      new Set(value.selection).size !== value.selection.length || value.selection.includes('revision') ||
      !Array.isArray(value.schemas) || !value.schemas.every(isObject) || !isObject(value.catalogs) ||
      !Array.isArray(value.items) || value.items.length > EXCHANGE_LIMITS.items) {
    throw new ExchangeFormatError('Envelope inválido ou versão não suportada')
  }
  const ids = new Set<string>()
  const selection = value.selection
  const accepted: ExchangeItem[] = []
  const acceptedIndexes: number[] = []
  const rejectedItems: ItemFailure[] = []
  for (const [index, item] of value.items.entries()) {
    if (!isObject(item) || !exactKeys(item, ['sourceId', 'schema', 'values']) || !isId(item.sourceId) ||
        !isObject(item.schema) || !exactKeys(item.schema, ['id', 'version']) ||
        !isId(item.schema.id) || !Number.isSafeInteger(item.schema.version) || (item.schema.version as number) < 1 ||
        !isObject(item.values) || Object.keys(item.values).some(key => !selection.includes(key))) {
      rejectedItems.push({ index, reason: 'invalid-item' })
      continue
    }
    if (ids.has(item.sourceId)) { rejectedItems.push({ index, reason: 'duplicate-source-id' }); continue }
    ids.add(item.sourceId)
    accepted.push(item as ExchangeItem)
    acceptedIndexes.push(index)
  }
  return { ...(value as ExchangeEnvelope), items: accepted, acceptedIndexes, rejectedItems }
}

/** Select only explicitly requested fields; caller supplies required schema/catalog dependencies. */
export function encodeExchange(input: {
  selection: string[]; schemas: JsonObject[]; catalogs: JsonObject
  items: { sourceId: string; schema: { id: string; version: number }; values: JsonObject }[]
}): string {
  const envelope = {
    format: 'content-deck.editorial', version: 1, selection: input.selection,
    schemas: input.schemas, catalogs: input.catalogs,
    items: input.items.map(item => ({ sourceId: item.sourceId, schema: item.schema,
      values: Object.fromEntries(input.selection.filter(key => Object.hasOwn(item.values, key)).map(key => [key, item.values[key]])) })),
  }
  if (validateEnvelope(envelope).rejectedItems.length) throw new ExchangeFormatError('Item inválido')
  const json = JSON.stringify(envelope)
  if (new TextEncoder().encode(json).length > EXCHANGE_LIMITS.bytes) throw new ExchangeFormatError('Arquivo excede o limite')
  return json
}

/** Parse without side effects. This does not verify schema definitions or field semantics. */
export function decodeExchange(json: string): DecodedExchange {
  if (new TextEncoder().encode(json).length > EXCHANGE_LIMITS.bytes) throw new ExchangeFormatError('Arquivo excede o limite')
  validateJsonLexemes(json)
  let parsed: unknown
  try { parsed = JSON.parse(json) } catch { throw new ExchangeFormatError('JSON inválido') }
  return validateEnvelope(parsed)
}
