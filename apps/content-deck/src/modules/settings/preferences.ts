export type Theme = 'light' | 'dark' | 'system'
export type Density = 'comfortable' | 'compact'
export type Preferences = { name: string; theme: Theme; density: Density }
export type StoragePort = Pick<Storage, 'getItem' | 'setItem'>
export type Status = 'ready' | 'saved' | 'unsaved' | 'read-error'
export type State = { preferences: Preferences; status: Status; error?: string }

export const STORAGE_KEY = 'content-deck.preferences.v1'
export const DEFAULTS: Readonly<Preferences> = Object.freeze({ name: 'Content Deck', theme: 'system', density: 'comfortable' })

function normalize(input: unknown): Preferences | null {
  if (!input || typeof input !== 'object') return null
  const value = input as Record<string, unknown>
  if (typeof value.name !== 'string' || !value.name.trim()) return null
  if (value.theme !== 'light' && value.theme !== 'dark' && value.theme !== 'system') return null
  if (value.density !== 'comfortable' && value.density !== 'compact') return null
  return { name: value.name.trim(), theme: value.theme, density: value.density }
}

/** Settings owns the entire preference record. A synchronous storage write commits it as one unit. */
export function createPreferences(storage: () => StoragePort) {
  let state: State = { preferences: { ...DEFAULTS }, status: 'ready' }
  const snapshot = (): State => ({ ...state, preferences: { ...state.preferences } })
  function read(): State {
    try {
      const raw = storage().getItem(STORAGE_KEY)
      const preferences = raw === null ? { ...DEFAULTS } : normalize(JSON.parse(raw))
      if (!preferences) throw new Error('Invalid preferences')
      state = { preferences, status: 'ready' }
    } catch {
      // Do not overwrite unknown persisted data. Retry reading before permitting writes.
      state = { ...state, status: 'read-error', error: 'Não foi possível ler as preferências. Tente novamente.' }
    }
    return snapshot()
  }
  function save(input: unknown): State {
    const preferences = normalize(input)
    if (!preferences) return { ...snapshot(), error: 'Informe um nome e selecione opções válidas.' }
    if (state.status === 'read-error') return snapshot()
    state = { preferences, status: 'unsaved' }
    try {
      storage().setItem(STORAGE_KEY, JSON.stringify(preferences))
      state = { preferences, status: 'saved' }
    } catch {
      state = { preferences, status: 'unsaved', error: 'Não foi possível salvar. As alterações estão apenas nesta sessão.' }
    }
    return snapshot()
  }
  return { read, save, retry: () => save(state.preferences), restore: () => save(DEFAULTS), current: snapshot }
}

export function effectiveTheme(theme: Theme, systemDark: boolean): 'light' | 'dark' {
  return theme === 'system' ? (systemDark ? 'dark' : 'light') : theme
}
