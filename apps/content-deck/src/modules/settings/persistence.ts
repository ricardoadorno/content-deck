import type { Settings } from './model.ts';
export const DB_NAME = 'content-deck-nano';
export const STORE = 'settings';
const KEY = 'workspace';
function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => { req.result.createObjectStore(STORE); };
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error('DATABASE_BLOCKED'));
    req.onsuccess = () => { req.result.onversionchange = () => req.result.close(); resolve(req.result); };
  });
}
export async function readSettings(): Promise<unknown> {
  const db = await open();
  try { return await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readonly');
    const req = tx.objectStore(STORE).get(KEY);
    tx.oncomplete = () => resolve(req.result);
    tx.onabort = () => reject(tx.error ?? new Error('READ_ABORTED'));
    tx.onerror = () => reject(tx.error);
  }); } finally { db.close(); }
}
export async function writeSettings(value: Settings): Promise<void> {
  const db = await open();
  try { await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error ?? new Error('WRITE_ABORTED'));
    tx.onerror = () => reject(tx.error);
    tx.objectStore(STORE).put(value, KEY);
  }); } finally { db.close(); }
}
