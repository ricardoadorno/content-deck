import { test } from 'node:test'
import assert from 'node:assert/strict'
import { decodeExchange, encodeExchange, ExchangeFormatError, EXCHANGE_LIMITS } from '../../src/modules/editorial-exchange/codec.ts'

function input() {
  return {
    selection: ['title', 'published', 'count', 'tags', 'missing'],
    schemas: [{ id: 'content-deck.editorial', version: 1 }],
    catalogs: { tags: [{ id: 'tag-a', name: 'Editorial' }] },
    items: [{ sourceId: 'one', schema: { id: 'content-deck.editorial', version: 1 },
      values: { title: '', published: false, count: 0, tags: [], privateText: 'secret', revision: 9 } }],
  }
}

test('selection preserves falsy values and absence; retains supplied dependencies and excludes local revision', () => {
  const encoded = encodeExchange(input())
  const decoded = decodeExchange(encoded)
  assert.deepEqual(decoded.items[0].values, { title: '', published: false, count: 0, tags: [] })
  assert.deepEqual(decoded.selection, input().selection)
  assert.deepEqual(decoded.schemas, input().schemas)
  assert.deepEqual(decoded.catalogs, input().catalogs)
  assert.equal(encoded.includes('secret'), false)
  assert.equal(encoded.includes('revision'), false)
})

test('invalid JSON, unknown version, extra fields and revision selection are rejected globally', () => {
  const valid = JSON.parse(encodeExchange(input()))
  for (const json of ['{', JSON.stringify({ ...valid, version: 2 }),
    JSON.stringify({ ...valid, extra: true }),
    JSON.stringify({ ...valid, selection: ['revision'] })]) {
    assert.throws(() => decodeExchange(json), ExchangeFormatError)
  }
})

test('batch reports invalid and duplicate items independently of valid items', () => {
  const valid = JSON.parse(encodeExchange(input()))
  valid.items = [valid.items[0], { ...valid.items[0], revision: 3 },
    { ...valid.items[0], sourceId: 'two', values: { unknown: 1 } }, valid.items[0],
    { ...valid.items[0], sourceId: 'three' }]
  const result = decodeExchange(JSON.stringify(valid))
  assert.equal(result.items.length, 2)
  assert.deepEqual(result.acceptedIndexes, [0, 4])
  assert.deepEqual(result.rejectedItems, [
    { index: 1, reason: 'invalid-item' }, { index: 2, reason: 'invalid-item' },
    { index: 3, reason: 'duplicate-source-id' },
  ])
})

test('export rejects negative zero instead of silently changing it', () => {
  const data = input()
  data.items[0].values.count = -0
  assert.throws(() => encodeExchange(data), ExchangeFormatError)
})

test('duplicate names and decimal information loss are rejected before parsing', () => {
  const valid = encodeExchange(input())
  const cases = [
    valid.replace('"count":0', '"count":9007199254740993'),
    valid.replace('"count":0', '"count":1.00000000000000001'),
    valid.replace('"count":0', '"count":1e400'),
    valid.replace('"count":0', '"count":-0'),
    valid.replace('"count":0', '"count":1,"count":2'),
    valid.replace('"count":0', '"count":1,"\\u0063ount":2'),
  ]
  for (const json of cases) assert.throws(() => decodeExchange(json), ExchangeFormatError)
  for (const token of ['0.1', '1e3', '1.2300', '-2', '9007199254740991']) {
    assert.doesNotThrow(() => decodeExchange(valid.replace('"count":0', `"count":${token}`)))
  }
})

test('bounds are applied before parsing and to item count and nested content', () => {
  assert.throws(() => decodeExchange(' '.repeat(EXCHANGE_LIMITS.bytes + 1)), ExchangeFormatError)
  const valid = JSON.parse(encodeExchange(input()))
  valid.items = Array.from({ length: EXCHANGE_LIMITS.items + 1 }, (_, i) => ({ ...valid.items[0], sourceId: String(i) }))
  assert.throws(() => decodeExchange(JSON.stringify(valid)), ExchangeFormatError)
  let nested: unknown = 'x'
  for (let i = 0; i < EXCHANGE_LIMITS.depth + 1; i++) nested = [nested]
  valid.items = []
  valid.catalogs = { nested }
  assert.throws(() => decodeExchange(JSON.stringify(valid)), ExchangeFormatError)
})
