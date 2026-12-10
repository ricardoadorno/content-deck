import { parseTree, type Node, type ParseError } from "jsonc-parser";
import { z } from "zod";
import {
  fileLimit,
  imageLimit,
  InvalidImageError,
  mediaTypes,
  validateImage,
  type MediaType,
} from "./library-media";
import type { LibraryReference, ReferenceContent } from "./library-store";

const format = "content-deck.library";
const identity = z.string().regex(/^[A-Za-z0-9_-]{1,128}$/);
const base64Alphabet =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const base64Pattern = /^[A-Za-z0-9+/]+={0,2}$/;
const fields = {
  id: identity,
  title: z.string().optional(),
  tags: z.array(z.string().regex(/\S/u)).default([]),
};
const entry = z.discriminatedUnion("kind", [
  z.strictObject({
    ...fields,
    kind: z.literal("text"),
    text: z.string().regex(/\S/u),
  }),
  z.strictObject({
    ...fields,
    kind: z.literal("image"),
    mediaType: z.enum(mediaTypes),
    data: z.string().regex(base64Pattern),
  }),
]);
const envelopeFields = { format: z.literal(format), version: z.literal(1) };
const envelope = z.strictObject({
  ...envelopeFields,
  references: z.array(z.unknown()),
});
const document = z.strictObject({
  ...envelopeFields,
  references: z.array(entry),
});
const allowedRoot = new Set(["format", "version", "references"]);
const allowedEntry = new Set([
  ...Object.keys(fields),
  "kind",
  "text",
  "mediaType",
  "data",
]);

export function libraryJsonSchema() {
  return z.toJSONSchema(document, {
    io: "input",
    metadata: z
      .registry<{ title: string; description: string }>()
      .add(document, {
        title: "Content Deck Library v1",
        description:
          "Estrutura de entrada Library v1. O aplicativo verifica também chaves, IDs repetidos, mídia, base64 e limites de tamanho.",
      }),
  });
}

type FileReference = {
  id: string;
  content: ReferenceContent;
  tagNames: string[];
};
export type ImportRow = {
  position: number;
  id?: string;
  errors: string[];
  item?: FileReference;
};

type ParseResult =
  | { kind: "ready"; rows: ImportRow[] }
  | { kind: "invalid-file"; errors: string[] };

function properties(node: Node) {
  return node.type === "object" ? (node.children ?? []) : [];
}

function fieldsOf(node: Node) {
  return Object.fromEntries(
    properties(node).flatMap(({ children: [key, value] = [] }) =>
      key && value ? [[String(key.value), value]] : [],
    ),
  );
}

function inspectKeys(node: Node, allowed: Set<string>) {
  const seen = new Set<string>();
  const errors: string[] = [];
  for (const { children: [key] = [] } of properties(node)) {
    const name = String(key?.value);
    if (seen.has(name)) errors.push(`${name}: campo repetido.`);
    if (!allowed.has(name)) errors.push(`${name}: campo não permitido.`);
    seen.add(name);
  }
  return errors;
}

function recognizedIds(node: Node) {
  const ids = new Set<string>();
  for (const { children: [key, value] = [] } of properties(node)) {
    if (key?.value !== "id") continue;
    const parsed = identity.safeParse(value?.value);
    if (parsed.success) ids.add(parsed.data);
  }
  return [...ids];
}

function schemaErrors(error: z.ZodError) {
  return error.issues.flatMap((issue) => {
    const path = issue.path.join(".");
    return issue.code === "unrecognized_keys"
      ? issue.keys.map((key) => `${key}: campo não permitido.`)
      : [`${path || "Entrada"}: valor ausente ou inválido.`];
  });
}

function base64Size(data: string) {
  const padding = data.endsWith("==") ? 2 : data.endsWith("=") ? 1 : 0;
  const final = base64Alphabet.indexOf(data.at(-padding - 1) ?? "");
  // An unused bit in the final sextet would give the same bytes another encoding.
  if (
    data.length % 4 !== 0 ||
    (padding && final % (padding === 2 ? 16 : 4) !== 0)
  )
    throw new InvalidImageError(
      "Base64 inválido. Use a forma padrão com padding.",
    );
  return (data.length / 4) * 3 - padding;
}

async function decodeImage(data: string, mediaType: MediaType) {
  const size = base64Size(data);
  if (size > imageLimit)
    throw new InvalidImageError("A imagem ultrapassa o limite de 10 MiB.");
  const decoded = atob(data);
  if (decoded.length !== size || decoded.length > imageLimit)
    throw new InvalidImageError("Tamanho da imagem inválido.");
  const bytes = Uint8Array.from(decoded, (byte) => byte.charCodeAt(0));
  return validateImage(new Blob([bytes]), mediaType);
}

export async function readLibraryFile(file: Blob): Promise<ParseResult> {
  if (file.size > fileLimit)
    return {
      kind: "invalid-file",
      errors: ["O arquivo ultrapassa o limite de 32 MiB."],
    };

  let root: Node | undefined;
  const diagnostics: ParseError[] = [];
  try {
    const source = new TextDecoder("utf-8", { fatal: true }).decode(
      await file.arrayBuffer(),
    );
    root = parseTree(source, diagnostics, {
      disallowComments: true,
      allowTrailingComma: false,
    });
  } catch {
    return {
      kind: "invalid-file",
      errors: ["Não foi possível ler o arquivo JSON em UTF-8."],
    };
  }
  if (!root || diagnostics.length)
    return {
      kind: "invalid-file",
      errors: ["O arquivo não contém JSON válido."],
    };

  const rootFields = fieldsOf(root);
  const rootErrors = inspectKeys(root, allowedRoot);
  const entries = rootFields.references;
  const parsed = envelope.safeParse({
    format: rootFields.format?.value,
    version: rootFields.version?.value,
    references: entries?.type === "array" ? [] : undefined,
  });
  if (!parsed.success) rootErrors.push(...schemaErrors(parsed.error));
  if (rootErrors.length)
    return { kind: "invalid-file", errors: [...new Set(rootErrors)] };

  const nodes = entries.children ?? [];
  const ids = nodes.map(recognizedIds);
  const occurrences = new Map<string, number>();
  for (const values of ids)
    for (const id of values)
      occurrences.set(id, (occurrences.get(id) ?? 0) + 1);
  const rows: ImportRow[] = [];
  for (const [index, node] of nodes.entries()) {
    const errors = inspectKeys(node, allowedEntry);
    for (const id of ids[index])
      if ((occurrences.get(id) ?? 0) > 1)
        errors.push(`id: ${id} aparece mais de uma vez no arquivo.`);

    const row = { position: index + 1, id: ids[index][0], errors };
    // Decode only scalar fields and the flat tags list. Invalid nesting is rejected.
    const values = fieldsOf(node);
    const input = Object.fromEntries(
      Object.entries(values).map(([key, value]) => [
        key,
        value.type === "array" && key === "tags"
          ? (value.children ?? []).map((tag) =>
              tag.type === "string" ? tag.value : null,
            )
          : value.type === "object" || value.type === "array"
            ? null
            : value.value,
      ]),
    );
    const result = entry.safeParse(input);
    if (!result.success) errors.push(...schemaErrors(result.error));
    if (result.success && !errors.length) {
      const { id, tags: tagNames, title } = result.data;
      try {
        const content: ReferenceContent =
          result.data.kind === "image"
            ? await decodeImage(result.data.data, result.data.mediaType)
            : { kind: "text", text: result.data.text };
        if (title !== undefined) content.title = title;
        rows.push({ ...row, item: { id, content, tagNames } });
        continue;
      } catch (error) {
        errors.push(
          `data: ${error instanceof InvalidImageError ? error.message : "Imagem inválida."}`,
        );
      }
    }
    rows.push({ ...row, errors: [...new Set(errors)] });
  }
  return { kind: "ready", rows };
}

function encodeImage(image: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => {
      const source = String(reader.result);
      resolve(source.slice(source.indexOf(",") + 1));
    };
    reader.readAsDataURL(image);
  });
}

export async function exportLibraryFile(
  records: { reference: LibraryReference; tagNames: string[] }[],
) {
  const header =
    '{"format":"content-deck.library","version":1,"references":[\n';
  const footer = "\n]}\n";
  const separator = ",\n";
  const encoder = new TextEncoder();
  const parts: string[] = [header];
  let size = header.length + footer.length;
  for (const { reference, tagNames } of records) {
    const { id, title, kind } = reference;
    const metadata = { id, title, tags: tagNames, kind };
    const record =
      kind === "text"
        ? JSON.stringify({ ...metadata, text: reference.text })
        : JSON.stringify({
            ...metadata,
            mediaType: reference.mediaType,
            data: "",
          });
    size +=
      encoder.encode(record).length + (parts.length > 1 ? separator.length : 0);
    if (kind === "image") size += Math.ceil(reference.image.size / 3) * 4;
    if (size > fileLimit) return { kind: "too-large" } as const;
    if (parts.length > 1) parts.push(separator);
    parts.push(
      kind === "text"
        ? record
        : record.slice(0, -2) + (await encodeImage(reference.image)) + '"}',
    );
  }
  parts.push(footer);
  const blob = new Blob(parts, { type: "application/json" });
  return blob.size > fileLimit
    ? ({ kind: "too-large" } as const)
    : ({ kind: "ready", blob } as const);
}
