/** Stable palette IDs are also used in the interchange format. */
export const TAG_COLORS = {
  red: { label: 'Vermelho', hex: '#c43d3d' },
  orange: { label: 'Laranja', hex: '#c65d11' },
  yellow: { label: 'Amarelo', hex: '#b47c00' },
  green: { label: 'Verde', hex: '#16804a' },
  blue: { label: 'Azul', hex: '#2563c9' },
  purple: { label: 'Roxo', hex: '#8248b5' },
  pink: { label: 'Rosa', hex: '#b84077' },
  gray: { label: 'Cinza', hex: '#68717c' },
} as const

export type TagColor = keyof typeof TAG_COLORS
export function isTagColor(value: unknown): value is TagColor {
  return typeof value === 'string' && Object.hasOwn(TAG_COLORS, value)
}
