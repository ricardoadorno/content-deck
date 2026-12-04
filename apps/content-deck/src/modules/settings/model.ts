export const themes = ['system', 'light', 'dark'] as const;
export const densities = ['comfortable', 'compact'] as const;
export type Settings = { workspaceName: string; theme: typeof themes[number]; density: typeof densities[number] };
export const defaults: Readonly<Settings> = Object.freeze({ workspaceName: 'Content Deck', theme: 'system', density: 'comfortable' });
export function validateSettings(value: unknown): Settings {
  if (!value || typeof value !== 'object') throw new Error('INVALID_SETTINGS');
  const v = value as Record<string, unknown>;
  if (typeof v.workspaceName !== 'string' || !v.workspaceName.trim() || v.workspaceName.trim().length > 60 || !themes.includes(v.theme as Settings['theme']) || !densities.includes(v.density as Settings['density'])) throw new Error('INVALID_SETTINGS');
  return { workspaceName: v.workspaceName.trim(), theme: v.theme as Settings['theme'], density: v.density as Settings['density'] };
}
