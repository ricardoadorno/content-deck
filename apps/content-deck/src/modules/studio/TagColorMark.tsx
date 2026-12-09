import { TAG_COLORS, type TagColor } from './tagColors'

/** The label remains visible and is the primary identifier. */
export function TagColorMark({ color }: { color?: TagColor }) {
  return color ? <span className="studio-tag-color" style={{ backgroundColor: TAG_COLORS[color].hex }} aria-label={`Cor: ${TAG_COLORS[color].label}`} role="img" /> : null
}
