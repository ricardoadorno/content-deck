import { colorFamilies, colorSteps } from '#lib/color-scales'

export const paletteGroups = [
  {
    label: 'Tokens do tema',
    items: [
      { value: 'background', label: 'Canvas (background)' },
      { value: 'foreground', label: 'Texto padrão (foreground)' },
      { value: 'card', label: 'Superfície (card)' },
      { value: 'muted-foreground', label: 'Texto secundário (muted-foreground)' },
      { value: 'primary', label: 'Ação primária (primary)' },
      { value: 'primary-foreground', label: 'Texto de ação (primary-foreground)' },
      { value: 'explore', label: 'Exploração (explore)' },
      { value: 'explore-foreground', label: 'Texto de exploração (explore-foreground)' },
      { value: 'discover', label: 'Descoberta (discover)' },
      { value: 'discover-foreground', label: 'Texto de descoberta (discover-foreground)' },
      { value: 'neutral-pure', label: 'Pure (neutral-pure)' },
    ],
  },
  ...colorFamilies.map(({ name, token }) => ({
    label: name,
    items: colorSteps.map((step) => ({ value: `${token}-${step}`, label: `${token}-${step}` })),
  })),
]

export const paletteItems = paletteGroups.flatMap(({ items }) => items)

export const typographyFields = {
  font: { label: 'Fonte', items: [{ value: 'interface', label: 'Inter' }, { value: 'display', label: 'Bricolage Grotesque' }] },
  size: { label: 'Tamanho', items: [14, 16, 18, 20, 24, 32, 40].map((size) => ({ value: String(size), label: `${size} px` })) },
  weight: { label: 'Peso', items: [{ value: '400', label: 'Regular · 400' }, { value: '700', label: 'Negrito · 700' }] },
  lineHeight: { label: 'Entrelinha', items: [1.25, 1.5, 1.75, 2].map((height) => ({ value: String(height), label: `${height.toLocaleString('pt-BR')}×` })) },
  padding: { label: 'Margem interna', items: [8, 16, 24, 32, 48].map((space) => ({ value: String(space), label: `${space} px` })) },
}

export type TypographyField = keyof typeof typographyFields
export type LabSettings = Record<TypographyField | 'foreground' | 'background', string>
export type LabPreset = { name: string; settings: LabSettings }

const reading: LabSettings = { foreground: 'foreground', background: 'background', font: 'interface', size: '16', weight: '400', lineHeight: '1.5', padding: '24' }

export const builtInPresets: LabPreset[] = [
  { name: 'Leitura', settings: reading },
  { name: 'Ação primária', settings: { ...reading, foreground: 'primary-foreground', background: 'primary', weight: '700', padding: '16' } },
  { name: 'Título editorial', settings: { ...reading, foreground: 'warm-100', background: 'ink-900', font: 'display', size: '32', weight: '700', lineHeight: '1.25', padding: '32' } },
]

const allowedFields = { foreground: { items: paletteItems }, background: { items: paletteItems }, ...typographyFields }
const storageKey = 'deck-ui-appearance-presets'

function isPreset(value: unknown): value is LabPreset {
  if (!value || typeof value !== 'object' || !('name' in value) || !('settings' in value)) return false
  const { name, settings } = value
  if (typeof name !== 'string' || !name.trim() || name.length > 64 || !settings || typeof settings !== 'object') return false
  return Object.entries(allowedFields).every(([field, { items }]) =>
    items.some(({ value: option }) => option === (settings as Record<string, unknown>)[field]),
  )
}

export function loadPresets(): LabPreset[] {
  try {
    const values: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return Array.isArray(values) ? values.filter(isPreset) : []
  } catch {
    return []
  }
}

export function storePresets(presets: LabPreset[]) {
  localStorage.setItem(storageKey, JSON.stringify(presets))
}
