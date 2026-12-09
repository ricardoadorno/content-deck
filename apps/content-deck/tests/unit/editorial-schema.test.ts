import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  DEFAULT_SCHEMA, STANDARD_FIELD_DEFINITIONS, isEditorialSchema, parseNumberDraft, validateFieldValues,
  type EditorialSchema,
} from '../../src/modules/editorial-schema/schema.ts'

const schema: EditorialSchema = {
  id: 'newsletter', version: 1, label: 'Boletim', fields: [
    { id: 'notes', label: 'Notas', type: 'longText', required: true },
    { id: 'count', label: 'Contagem', type: 'number', required: true },
    { id: 'approved', label: 'Aprovado', type: 'boolean', required: true },
    { id: 'topics', label: 'Assuntos', type: 'multipleOptions', required: true,
      options: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }] },
    { id: 'audienceRef', label: 'Público', type: 'classification', required: false, catalogId: 'people' },
    { id: 'day', label: 'Dia', type: 'date', required: false },
    { id: 'moment', label: 'Instante', type: 'instant', required: false },
  ],
}

test('numeric drafts never round decimal input silently', () => {
  assert.equal(parseNumberDraft('9007199254740993'), '9007199254740993')
  assert.equal(parseNumberDraft('1.00000000000000001'), '1.00000000000000001')
  assert.equal(parseNumberDraft('-0'), '-0')
  assert.equal(parseNumberDraft(''), '')
  assert.equal(parseNumberDraft('0.1'), 0.1)
  assert.equal(parseNumberDraft('1.2300'), 1.23)
})

test('the default schema exposes stable fields, types and cardinalities', () => {
  assert.deepEqual(STANDARD_FIELD_DEFINITIONS.map(({ id, type, cardinality }) => [id, type, cardinality]), [
    ['title', 'shortText', 'one'], ['body', 'formattedText', 'one'], ['status', 'stateRef', 'one'],
    ['tags', 'tagRef', 'many'], ['category', 'categoryRef', 'optional'], ['summary', 'longText', 'optional'],
    ['objective', 'shortText', 'optional'], ['audience', 'shortText', 'optional'],
    ['channel', 'channelRef', 'optional'], ['format', 'formatRef', 'optional'],
    ['createdAt', 'instant', 'optional'], ['updatedAt', 'instant', 'optional'], ['dueDate', 'date', 'optional'],
  ])
})

test('incomplete draft is savable, but required fields block ready', () => {
  assert.equal(isEditorialSchema(DEFAULT_SCHEMA), true)
  assert.equal(isEditorialSchema(schema), true)
  const result = validateFieldValues(schema, {})
  assert.equal(result.canSave, true)
  assert.equal(result.canMarkReady, false)
  assert.deepEqual(result.issues.map(issue => issue.fieldId), ['notes', 'count', 'approved', 'topics'])
})

test('empty and falsy explicit values are distinct from absence', () => {
  const result = validateFieldValues(schema, { notes: '', count: 0, approved: false, topics: [] })
  assert.deepEqual(result, { issues: [{ fieldId: 'notes', code: 'empty-required' }, { fieldId: 'topics', code: 'empty-required' }], canSave: true, canMarkReady: false })
  assert.equal(validateFieldValues(schema, { notes: 'ok', count: 0, approved: false, topics: ['a'] }).canMarkReady, true)
})

test('rejects invalid values and unknown fields without dropping them', () => {
  const values = { notes: 'x', count: Infinity, approved: false, topics: ['a', 'a'], extra: 'keep me' }
  const before = structuredClone(values)
  const result = validateFieldValues(schema, values)
  assert.equal(result.canSave, false)
  assert.deepEqual(result.issues, [
    { fieldId: 'extra', code: 'unknown-field' },
    { fieldId: 'count', code: 'invalid-value' },
    { fieldId: 'topics', code: 'invalid-value' },
  ])
  assert.deepEqual(values, before)
})

test('classification and temporal values fail closed when their validators are unavailable', () => {
  const values = { notes: 'x', count: 1, approved: true, topics: ['b'], audienceRef: 'p1', day: '2024-02-29', moment: '2024-02-29T00:00:00.000Z' }
  const missing = validateFieldValues(schema, values)
  assert.deepEqual(missing.issues.map(issue => issue.code), ['unavailable-validator', 'unavailable-validator', 'unavailable-validator'])
  const context = { classifications: { people: ['p1'] }, civilDate: (s: string) => s === '2024-02-29', instant: (s: string) => s === '2024-02-29T00:00:00.000Z' }
  assert.equal(validateFieldValues(schema, values, context).canMarkReady, true)
  assert.equal(validateFieldValues(schema, { ...values, audienceRef: 'other', day: '2023-02-29' }, context).canSave, false)
})

test('definitions reject duplicate IDs, reserved IDs, unsupported types and bad references', () => {
  const f = schema.fields[0]
  assert.equal(isEditorialSchema({ ...schema, fields: [f, f] }), false)
  assert.equal(isEditorialSchema({ ...schema, fields: [{ ...f, id: 'title' }] }), false)
  assert.equal(isEditorialSchema({ ...schema, fields: [{ ...f, id: 'id' }] }), false)
  assert.equal(isEditorialSchema({ ...schema, fields: [{ ...f, id: 'revision' }] }), false)
  assert.equal(isEditorialSchema({ ...schema, version: 0 }), false)
  assert.equal(isEditorialSchema({ ...schema, fields: [{ ...f, type: 'richText' }] }), false)
  assert.equal(isEditorialSchema({ ...schema, fields: [{ id: 'c', label: 'C', required: false, type: 'classification' }] }), false)
  assert.equal(isEditorialSchema({ ...schema, fields: [{ id: 'o', label: 'O', required: false, type: 'singleOption', options: [{ id: 'x', label: 'X' }, { id: 'x', label: 'Y' }] }] }), false)
  assert.equal(isEditorialSchema({ ...schema, fields: [{ ...f, unwanted: 1 }] }), false)
})

test('renaming fields and options keeps IDs and existing values valid', () => {
  const renamed: EditorialSchema = { ...schema, fields: schema.fields.map(field => ({
    ...field, label: field.label + ' editado', options: field.options?.map(option => ({ ...option, label: option.label + ' editado' })),
  })) }
  assert.equal(isEditorialSchema(renamed), true)
  assert.equal(validateFieldValues(renamed, { notes: 'x', count: 1, approved: false, topics: ['a'] }).canMarkReady, true)
})
