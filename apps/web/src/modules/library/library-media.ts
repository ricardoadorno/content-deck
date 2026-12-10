export const imageLimit = 10 * 1024 * 1024;
export const fileLimit = 32 * 1024 * 1024;
export const mediaTypes = ["image/png", "image/jpeg", "image/webp"] as const;

export type MediaType = (typeof mediaTypes)[number];
export type LibraryImage = {
  kind: "image";
  image: Blob;
  mediaType: MediaType;
};

export class InvalidImageError extends Error {}

function mediaType(bytes: Uint8Array): MediaType | undefined {
  const has = (offset: number, signature: number[]) =>
    signature.every((byte, index) => bytes[offset + index] === byte);

  if (has(0, [137, 80, 78, 71, 13, 10, 26, 10])) return "image/png";
  if (has(0, [255, 216, 255])) return "image/jpeg";
  if (has(0, [82, 73, 70, 70]) && has(8, [87, 69, 66, 80])) return "image/webp";
}

export async function validateImage(
  source: Blob,
  expectedType?: MediaType,
): Promise<LibraryImage> {
  if (source.size > imageLimit)
    throw new InvalidImageError("A imagem ultrapassa o limite de 10 MiB.");

  const type = mediaType(
    new Uint8Array(await source.slice(0, 12).arrayBuffer()),
  );
  if (!type)
    throw new InvalidImageError(
      "Selecione uma imagem PNG, JPEG ou WebP válida.",
    );
  if (expectedType && type !== expectedType)
    throw new InvalidImageError("O tipo de mídia não corresponde à imagem.");

  const image = new Blob([source], { type });
  try {
    const decoded = await createImageBitmap(image);
    decoded.close();
  } catch {
    throw new InvalidImageError("Não foi possível decodificar a imagem.");
  }
  return { kind: "image", image, mediaType: type };
}
