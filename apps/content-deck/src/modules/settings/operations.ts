import { defaults, validateSettings } from './model.ts';
import type { Settings } from './model.ts';
import { readSettings, writeSettings } from './persistence.ts';
export type Signal = { operationId: string; operation: 'load' | 'save' | 'reset'; outcome: 'success' | 'rejected' | 'failure'; durationMs: number };
export type Result = { ok: true; value: Settings } | { ok: false; reason: 'invalid' | 'storage' };
// A narrow dependency seam permits testing real outcome semantics without simulating IDB in unit tests.
export function createSettingsOperations(deps = { read: readSettings, write: writeSettings, emit: (signal: Signal) => console.info('[settings]', signal) }) {
  async function run(operation: Signal['operation'], value?: unknown): Promise<Result> {
    const operationId = crypto.randomUUID(); const start = performance.now();
    let outcome: Signal['outcome'] = 'failure';
    try {
      let settings: Settings;
      if (operation === 'load') {
        const stored = await deps.read();
        settings = stored === undefined ? { ...defaults } : validateSettings(stored);
      } else {
        try { settings = operation === 'reset' ? { ...defaults } : validateSettings(value); }
        catch { outcome = 'rejected'; return { ok: false, reason: 'invalid' }; }
        await deps.write(settings);
      }
      outcome = 'success'; return { ok: true, value: settings };
    } catch { return { ok: false, reason: 'storage' }; }
    finally { try { deps.emit({ operationId, operation, outcome, durationMs: Math.max(0, performance.now()-start) }); } catch { /* diagnostic sink must not change committed outcomes */ } }
  }
  return { load: () => run('load'), save: (value: unknown) => run('save', value), reset: () => run('reset') };
}
export const settingsOperations = createSettingsOperations();
