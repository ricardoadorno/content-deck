import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createPreferences, DEFAULTS, effectiveTheme, STORAGE_KEY } from '../../src/modules/settings/preferences.ts'

function fixture() {
  const data = new Map<string, string>()
  let failRead = false, failWrite = false
  const storage = {
    getItem(key: string) { if (failRead) throw Error('read'); return data.get(key) ?? null },
    setItem(key: string, value: string) { if (failWrite) throw Error('write'); data.set(key, value) },
  }
  return { data, storage, setReadFailure(value: boolean) { failRead = value }, setWriteFailure(value: boolean) { failWrite = value } }
}

test('preferences persist normalized values, validate inputs and return detached snapshots', () => {
  const f = fixture(), settings = createPreferences(() => f.storage)
  assert.deepEqual(settings.read().preferences, DEFAULTS)
  assert.equal(settings.save({ name: '  Studio  ', theme: 'dark', density: 'compact' }).status, 'saved')
  const read = createPreferences(() => f.storage).read()
  assert.deepEqual(read.preferences, { name: 'Studio', theme: 'dark', density: 'compact' })
  read.preferences.name = 'mutated'
  assert.equal(settings.current().preferences.name, 'Studio')
  assert.ok(settings.save({ ...read.preferences, name: '  ' }).error)
  assert.equal(createPreferences(() => f.storage).read().preferences.name, 'Studio')
  assert.ok(settings.save({ ...read.preferences, theme: 'other' }).error)
})

test('failed writes keep session values, allow retry and leave persisted values intact', () => {
  const f = fixture(), settings = createPreferences(() => f.storage)
  settings.read()
  settings.save({ ...DEFAULTS, name: 'Saved' })
  f.setWriteFailure(true)
  const result = settings.save({ ...DEFAULTS, name: 'Session' })
  assert.equal(result.status, 'unsaved')
  assert.equal(result.preferences.name, 'Session')
  assert.equal(createPreferences(() => f.storage).read().preferences.name, 'Saved')
  f.setWriteFailure(false)
  assert.equal(settings.retry().status, 'saved')
  assert.equal(createPreferences(() => f.storage).read().preferences.name, 'Session')
})

test('restore is one preference write, keeps other data and can be retried after failure', () => {
  const f = fixture(), settings = createPreferences(() => f.storage)
  f.data.set('acervo', 'untouched')
  settings.read()
  settings.save({ name: 'Saved', theme: 'dark', density: 'compact' })
  const previous = f.data.get(STORAGE_KEY)
  f.setWriteFailure(true)
  const failed = settings.restore()
  assert.equal(failed.status, 'unsaved')
  assert.deepEqual(failed.preferences, DEFAULTS)
  assert.equal(f.data.get(STORAGE_KEY), previous)
  assert.equal(f.data.get('acervo'), 'untouched')
  f.setWriteFailure(false)
  assert.equal(settings.retry().status, 'saved')
  assert.deepEqual(createPreferences(() => f.storage).read().preferences, DEFAULTS)
  assert.equal(f.data.get('acervo'), 'untouched')
})

test('read errors or corrupted data never silently become absence or permit overwrite', () => {
  const f = fixture()
  f.data.set(STORAGE_KEY, '{invalid')
  const settings = createPreferences(() => f.storage)
  assert.equal(settings.read().status, 'read-error')
  assert.equal(settings.save(DEFAULTS).status, 'read-error')
  assert.equal(f.data.get(STORAGE_KEY), '{invalid')
  f.data.delete(STORAGE_KEY)
  f.setReadFailure(true)
  assert.equal(settings.read().status, 'read-error')
  f.setReadFailure(false)
  assert.equal(settings.read().status, 'ready')
  assert.equal(settings.save(DEFAULTS).status, 'saved')
})

test('system theme resolves dynamically and explicit selection ignores system', () => {
  assert.equal(effectiveTheme('system', true), 'dark')
  assert.equal(effectiveTheme('system', false), 'light')
  assert.equal(effectiveTheme('dark', false), 'dark')
  assert.equal(effectiveTheme('light', true), 'light')
})
