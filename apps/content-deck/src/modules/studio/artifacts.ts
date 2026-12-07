export type Artifact = { id: string; title: string; content: string; revision: number }
export type Draft = Pick<Artifact, 'id' | 'title' | 'content'>
const DB_NAME = 'content-deck.studio.v1'
const STORE = 'artifacts'

function valid(value: unknown): value is Artifact {
  if (!value || typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  return typeof record.id === 'string' && record.id.length > 0 && typeof record.title === 'string' && typeof record.content === 'string' && Number.isSafeInteger(record.revision) && (record.revision as number) > 0
}
function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    let request: IDBOpenDBRequest
    let blocked = false
    try { request = indexedDB.open(DB_NAME, 1) } catch (error) { reject(error); return }
    request.onupgradeneeded = () => { request.result.createObjectStore(STORE, { keyPath: 'id' }) }
    request.onerror = () => reject(request.error)
    request.onblocked = () => { blocked = true; reject(new Error('blocked')) }
    request.onsuccess = () => {
      if (blocked) { request.result.close(); return }
      request.result.onversionchange = () => request.result.close()
      resolve(request.result)
    }
  })
}
export async function listArtifacts(): Promise<Artifact[]> {
  const db = await open()
  return new Promise((resolve, reject) => {
    let tx: IDBTransaction
    try { tx = db.transaction(STORE, 'readonly') } catch (error) { db.close(); reject(error); return }
    const request = tx.objectStore(STORE).getAll()
    let records: Artifact[] = []
    request.onsuccess = () => {
      if (!Array.isArray(request.result) || !request.result.every(valid)) { tx.abort(); return }
      records = request.result
    }
    tx.oncomplete = () => { db.close(); resolve(records) }
    tx.onabort = tx.onerror = () => { db.close(); reject(tx.error ?? new Error('read failed')) }
  })
}
export class ConflictError extends Error {}
export class RevisionLimitError extends Error {}
// IndexedDB serializes readwrite transactions across tabs; check and write share one transaction.
export async function saveArtifact(draft: Draft, expectedRevision: number | null): Promise<Artifact> {
  const db = await open()
  return new Promise((resolve, reject) => {
    let tx: IDBTransaction
    try { tx = db.transaction(STORE, 'readwrite') } catch (error) { db.close(); reject(error); return }
    const store = tx.objectStore(STORE)
    const read = store.get(draft.id)
    let result: Artifact | undefined
    let conflict = false
    let revisionLimit = false
    read.onsuccess = () => {
      const current: unknown = read.result
      if ((current !== undefined && !valid(current)) || (current === undefined ? expectedRevision !== null : current.revision !== expectedRevision)) {
        conflict = true
        tx.abort()
        return
      }
      if (expectedRevision === Number.MAX_SAFE_INTEGER) {
        revisionLimit = true
        tx.abort()
        return
      }
      result = { ...draft, revision: (expectedRevision ?? 0) + 1 }
      store.put(result)
    }
    tx.oncomplete = () => { db.close(); resolve(result!) }
    tx.onabort = tx.onerror = () => { db.close(); reject(conflict ? new ConflictError() : revisionLimit ? new RevisionLimitError() : tx.error ?? new Error('save failed')) }
  })
}
