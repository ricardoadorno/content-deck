import { test } from 'node:test'
import assert from 'node:assert/strict'
import { decodeExchange, encodeExchange } from '../../src/modules/editorial-exchange/codec.ts'
import { projectConfirmedSnapshot } from '../../src/modules/editorial-exchange/project.ts'
import { prepareImportItem } from '../../src/modules/editorial-exchange/prepare-import.ts'

const snapshot = {
  pieces: [{ id: 'a', title: 'Olá', content: 'Texto\nliteral', stateId: 'draft', tagIds: ['t'] }],
  catalog: { states: [{ id: 'draft', name: 'Rascunho' }], tags: [{ id: 't', name: 'Tag' }] },
}
const target = { exists: false, ...snapshot.catalog }
const exported = () => decodeExchange(projectConfirmedSnapshot({ snapshot, itemIds: ['a'], selection: ['title', 'body', 'status', 'tags', 'createdAt'] }))

test('prepares selected values and dependencies without inventing dates or writing', () => {
  const decoded = exported()
  const before = structuredClone(target)
  const result = prepareImportItem({ decoded, sourceIndex: 0, target })
  assert.deepEqual(result, { status: 'ready', value: { id: 'a', title: 'Olá', content: 'Texto\nliteral', stateId: 'draft', tagIds: ['t'] }, omitted: ['updatedAt', 'dueDate'] })
  assert.deepEqual(target, before)
  assert.equal(prepareImportItem({ decoded, sourceIndex: 0, target: { ...target, exists: true } }).status, 'rejected')
  assert.equal(prepareImportItem({ decoded, sourceIndex: 0, target: { ...target, tags: [{ id: 't', name: 'Renomeada' }] } }).status, 'rejected')
})

test('partial projections are reported, and unknown fields and schema versions are rejected', () => {
  const partial = decodeExchange(projectConfirmedSnapshot({ snapshot, itemIds: ['a'], selection: ['title'] }))
  assert.deepEqual(prepareImportItem({ decoded: partial, sourceIndex: 0, target }), {
    status: 'ready', value: { id: 'a', title: 'Olá', content: '', stateId: 'draft', tagIds: [] },
    omitted: ['body', 'status', 'tags', 'createdAt', 'updatedAt', 'dueDate'],
  })
  partial.selection.push('unknown')
  assert.equal(prepareImportItem({ decoded: partial, sourceIndex: 0, target }).status, 'rejected')
  const invalidSchema = exported()
  invalidSchema.schemas[0].version = 2
  assert.equal(prepareImportItem({ decoded: invalidSchema, sourceIndex: 0, target }).status, 'rejected')
})

test('structured body needs the authoritative validator and preserves the document', () => {
  const document = { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Olá' }] }] }
  const source = encodeExchange({ selection: ['body'], schemas: [{ id: 'content-deck.editorial', version: 1, label: 'Conteúdo editorial', fields: [] }],
    catalogs: {}, items: [{ sourceId: 'a', schema: { id: 'content-deck.editorial', version: 1 }, values: { body: { kind: 'structured', version: 1, document } } }] })
  const decoded = decodeExchange(source)
  assert.equal(prepareImportItem({ decoded, sourceIndex: 0, target }).status, 'rejected')
  const prepared = prepareImportItem({ decoded, sourceIndex: 0, target, projectBody: () => 'Olá' })
  assert.equal(prepared.status, 'ready')
  if (prepared.status === 'ready') { assert.deepEqual(prepared.value.body?.document, document); assert.equal(prepared.value.content, 'Olá') }
})

test('date input fails closed without Temporal and preserves canonical epoch milliseconds when supplied', () => {
  const source = encodeExchange({ selection: ['createdAt'], schemas: [{ id: 'content-deck.editorial', version: 1, label: 'Conteúdo editorial', fields: [] }],
    catalogs: {}, items: [{ sourceId: 'a', schema: { id: 'content-deck.editorial', version: 1 }, values: { createdAt: '1970-01-01T00:00:01.000Z' } }] })
  const decoded = decodeExchange(source)
  assert.equal(prepareImportItem({ decoded, sourceIndex: 0, target }).status, 'rejected')
  const temporal = { Instant: { from: (text: string) => ({ epochMilliseconds: 1000, toString: () => text }) }, PlainDate: { from: (text: string) => ({ toString: () => text }) } }
  const ready = prepareImportItem({ decoded, sourceIndex: 0, target, temporal })
  assert.equal(ready.status === 'ready' && ready.value.createdAt, 1000)
})
