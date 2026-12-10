/** A decorative palette assignment: tag color does not encode its meaning. */
export function tagTone(name: string): "indigo" | "jade" | "orange" {
  const tones = ["indigo", "jade", "orange"] as const;
  const hash = Array.from(
    name.normalize("NFC").toLocaleLowerCase("pt-BR"),
  ).reduce(
    (value, character) => (value * 31 + character.codePointAt(0)!) >>> 0,
    0,
  );
  return tones[hash % tones.length];
}
