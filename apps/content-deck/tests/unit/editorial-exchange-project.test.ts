import { test } from 'node:test'
import assert from 'node:assert/strict'
import { decodeExchange } from '../../src/modules/editorial-exchange/codec.ts'
import { projectConfirmedSnapshot, type ConfirmedSnapshot } from '../../src/modules/editorial-exchange/project.ts'

function fixture(): ConfirmedSnapshot {
  return {
    pieces: [
      { id: 'one', title: 'Título', content: 'texto\n  literal ', stateId: 'draft', tagIds: ['tag-a'] },
      { id: 'two', title: 'Segredo', content: 'outro conteúdo', stateId: 'draft', tagIds: [] },
    ],
    catalog: { states: [{ id: 'draft', name: 'Rascunho' }, { id: 'other', name: 'Reservado' }],
      tags: [{ id: 'tag-a', name: 'Tag renomeada' }, { id: 'tag-b', name: 'Privada' }] },
  }
}

test('exports selected confirmed pieces and fields with only necessary catalog identities', () => {
  const json = projectConfirmedSnapshot({ snapshot: fixture(), itemIds: ['one'], selection: ['body', 'tags'] })
  const envelope = decodeExchange(json)
  assert.deepEqual(envelope.items[0].values, { body: { kind: 'plain', text: 'texto\n  literal ' }, tags: ['tag-a'] })
  assert.deepEqual(envelope.catalogs, { tags: [{ id: 'tag-a', name: 'Tag renomeada' }] })
  assert.ok(!json.includes('Segredo') && !json.includes('Privada') && !json.includes('revision') && !json.includes('Reservado'))
})

test('does not flatten formatted bodies and requires a validator for body and projection', () => {
  const doc = { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Oi', marks: [{ type: 'strong' }] }] }] }
  const snapshot = fixture()
  snapshot.pieces = [{ id: 'x', title: '', content: 'Oi', stateId: 'draft', tagIds: [], body: { version: 1, document: doc } }]
  const input = { snapshot, itemIds: ['x'], selection: ['body'] }
  assert.throws(() => projectConfirmedSnapshot(input), /não verificável/)
  assert.throws(() => projectConfirmedSnapshot({ ...input, validateBody: () => false }), /não verificável/)
  const result = decodeExchange(projectConfirmedSnapshot({ ...input, validateBody: (body, text) => body.document === doc && text === 'Oi' }))
  assert.deepEqual(result.items[0].values.body, { kind: 'structured', version: 1, document: doc })
})

test('rejects invalid selections, unsupported schema and missing or ambiguous references', () => {
  const snapshot = fixture()
  assert.throws(() => projectConfirmedSnapshot({ snapshot, itemIds: ['one'], selection: ['revision'] }), /não suportado/)
  assert.throws(() => projectConfirmedSnapshot({ snapshot, itemIds: ['missing'], selection: ['title'] }), /não encontrada/)
  const custom = fixture()
  custom.pieces = [{ ...custom.pieces[0], schemaId: 'custom' }]
  assert.throws(() => projectConfirmedSnapshot({ snapshot: custom, itemIds: ['one'], selection: ['title'] }), /personalizado/)
  const missing = fixture()
  missing.catalog = { ...missing.catalog, tags: [] }
  assert.throws(() => projectConfirmedSnapshot({ snapshot: missing, itemIds: ['one'], selection: ['tags'] }), /referência/)
  const duplicate = fixture()
  duplicate.catalog = { ...duplicate.catalog, states: [{ id: 'draft', name: 'a' }, { id: 'draft', name: 'b' }] }
  assert.throws(() => projectConfirmedSnapshot({ snapshot: duplicate, itemIds: ['one'], selection: ['status'] }), /ambíguo/)
})

test('unknown dates remain absent and known dates require Temporal and a supported profile', () => {
  const snapshot = fixture()
  const input = { snapshot, itemIds: ['one'], selection: ['createdAt', 'updatedAt', 'dueDate'] }
  assert.deepEqual(decodeExchange(projectConfirmedSnapshot(input)).items[0].values, {})
  snapshot.pieces = [{ ...snapshot.pieces[0], createdAt: 1000 }]
  assert.throws(() => projectConfirmedSnapshot(input), /Temporal indisponível/)
  const temporal = { Instant: { fromEpochMilliseconds: (ms: number) => ({ epochMilliseconds: ms, toString: () => '1970-01-01T00:00:01.000Z' }) },
    PlainDate: { from: (value: string) => ({ toString: () => value }) } }
  assert.equal(decodeExchange(projectConfirmedSnapshot({ ...input, temporal })).items[0].values.createdAt, '1970-01-01T00:00:01.000Z')
  const outside = { ...temporal, Instant: { fromEpochMilliseconds: (ms: number) => ({ epochMilliseconds: ms, toString: () => '+275760-09-13T00:00:00.000Z' }) } }
  assert.throws(() => projectConfirmedSnapshot({ ...input, temporal: outside }), /incompatível/)
})
