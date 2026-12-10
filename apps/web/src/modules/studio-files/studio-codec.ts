import {
  parseTree,
  printParseErrorCode,
  type Node,
  type ParseError,
} from "jsonc-parser";
import { z } from "zod";
import { instantPattern, parseInstant } from "../../packages/rfc3339";
import type { StudioContent, StudioImportChoice } from "../studio";

const format = "content-deck.studio";
const id = z.string().regex(/^[A-Za-z0-9_-]{1,128}$/);
const civilDate = z.iso.date().refine((value) => !value.startsWith("0000"));
const unconfirmedLeapMessage =
  "Segundo intercalar fora da cobertura confirmada da lista IERS local.";
const instant = z
  .string()
  .regex(instantPattern)
  .superRefine((value, context) => {
    const result = parseInstant(value);
    if (result.kind !== "valid")
      context.addIssue({
        code: "custom",
        message:
          result.kind === "unconfirmed-leap"
            ? unconfirmedLeapMessage
            : "Instante inválido.",
      });
  })
  .describe(
    "Instante RFC 3339. O aplicativo verifica a data e se o segundo intercalar foi confirmado pelo IERS.",
  );
const itemFields = {
  id,
  title: z.string().default(""),
  description: z.string().default(""),
  body: z.string().default(""),
  tags: z.array(z.string().regex(/\S/u)).default([]),
  createdAt: instant.optional(),
  updatedAt: instant.optional(),
};

const item = z.discriminatedUnion("status", [
  z.strictObject({ ...itemFields, status: z.literal("draft") }),
  z.strictObject({
    ...itemFields,
    status: z.literal("review"),
    reviewDate: civilDate,
  }),
  z.strictObject({
    ...itemFields,
    status: z.literal("done"),
    reviewDate: civilDate.optional(),
    publicationDate: civilDate,
  }),
]);

const envelope = {
  format: z.literal(format),
  version: z.literal(1),
};
const envelopeReader = z.strictObject({
  ...envelope,
  items: z.array(z.unknown()),
});
const studioFile = z.strictObject({ ...envelope, items: z.array(item) });
const itemKeys = new Set([
  ...Object.keys(itemFields),
  "status",
  "reviewDate",
  "publicationDate",
]);
const envelopeKeys = new Set(["format", "version", "items"]);

export function studioJsonSchema() {
  return z.toJSONSchema(studioFile, {
    io: "input",
    metadata: z
      .registry<{ title: string; description: string }>()
      .add(studioFile, {
        title: "Content Deck Studio v1",
        description:
          "Estrutura de entrada Studio v1. O aplicativo valida também datas reais, chaves e IDs repetidos.",
      }),
  });
}

type StudioFileItem = z.output<typeof item>;

export type ImportRow = {
  position: number;
  id?: string;
  errors: string[];
  item?: StudioFileItem;
};

type ParseResult =
  | { kind: "ready"; rows: ImportRow[] }
  | { kind: "invalid-file"; errors: string[] };

function properties(node: Node): Node[] {
  return node.type === "object" ? (node.children ?? []) : [];
}

function decodedValue(node: Node): unknown {
  if (node.type === "object") {
    return Object.fromEntries(
      properties(node).map(({ children: [key, value] = [] }) => [
        key?.value,
        value && decodedValue(value),
      ]),
    );
  }
  if (node.type === "array") return (node.children ?? []).map(decodedValue);
  return node.value;
}

function repeatedFields(node: Node, path = ""): string[] {
  if (node.type === "array") {
    return (node.children ?? []).flatMap((entry, index) =>
      repeatedFields(entry, `${path}[${index}]`),
    );
  }
  const seen = new Set<string>();
  const errors: string[] = [];
  for (const { children: [key, value] = [] } of properties(node)) {
    if (!key || !value) continue;
    const name: string = key.value;
    const field = path ? `${path}.${name}` : name;
    if (seen.has(name)) errors.push(`${field}: campo repetido.`);
    seen.add(name);
    errors.push(...repeatedFields(value, field));
  }
  return errors;
}

function schemaErrors(error: z.ZodError): string[] {
  return error.issues.flatMap((issue) => {
    const path = issue.path.join(".");
    if (issue.code === "unrecognized_keys") {
      return issue.keys.map(
        (key) => `${path ? `${path}.` : ""}${key}: campo não permitido.`,
      );
    }
    if (issue.code === "custom" && issue.message === unconfirmedLeapMessage)
      return [`${path}: ${issue.message}`];
    return [`${path || "Entrada"}: valor ausente ou inválido.`];
  });
}

function unrecognizedFields(node: Node, allowed: ReadonlySet<string>) {
  return properties(node).flatMap(({ children: [key] = [] }) =>
    key && !allowed.has(key.value)
      ? [`${key.value}: campo não permitido.`]
      : [],
  );
}

function readIds(node: Node): string[] {
  const ids = new Set<string>();
  for (const { children: [key, value] = [] } of properties(node)) {
    if (key?.value !== "id") continue;
    const parsed = id.safeParse(value?.value);
    if (parsed.success) ids.add(parsed.data);
  }
  return [...ids];
}

export function parseStudioFile(source: string): ParseResult {
  const syntaxErrors: ParseError[] = [];
  let root: Node | undefined;
  try {
    root = parseTree(source, syntaxErrors, { allowTrailingComma: true });
  } catch {
    return {
      kind: "invalid-file",
      errors: ["Não foi possível interpretar o JSONC."],
    };
  }
  if (!root || syntaxErrors.length) {
    return {
      kind: "invalid-file",
      errors: syntaxErrors.length
        ? syntaxErrors.map(
            ({ error, offset }) =>
              `JSONC inválido na posição ${offset + 1} (${printParseErrorCode(error)}).`,
          )
        : ["O arquivo está vazio."],
    };
  }

  const seen = new Set<string>();
  const rootErrors = unrecognizedFields(root, envelopeKeys);
  const rootFields: [string, unknown][] = [];
  let entries: Node[] = [];
  for (const { children: [key, value] = [] } of properties(root)) {
    if (!key || !value) continue;
    const name: string = key.value;
    if (seen.has(name)) rootErrors.push(`${name}: campo repetido no envelope.`);
    seen.add(name);
    if (name === "items" && value.type === "array") {
      entries = value.children ?? [];
      rootFields.push([name, []]);
    } else {
      rootFields.push([name, value.value]);
    }
  }

  const parsed = envelopeReader.safeParse(Object.fromEntries(rootFields));
  if (!parsed.success) rootErrors.push(...schemaErrors(parsed.error));
  if (rootErrors.length)
    return { kind: "invalid-file", errors: [...new Set(rootErrors)] };

  const idsByEntry = entries.map(readIds);
  const occurrences = new Map<string, number>();
  for (const ids of idsByEntry) {
    for (const value of ids)
      occurrences.set(value, (occurrences.get(value) ?? 0) + 1);
  }

  return {
    kind: "ready",
    rows: entries.map((node, index) => {
      const ids = idsByEntry[index];
      const errors = [
        ...repeatedFields(node),
        ...unrecognizedFields(node, itemKeys),
      ];
      for (const value of ids) {
        if ((occurrences.get(value) ?? 0) > 1)
          errors.push(`id: ${value} aparece mais de uma vez no arquivo.`);
      }
      const result = item.safeParse(decodedValue(node));
      if (!result.success) errors.push(...schemaErrors(result.error));
      return {
        position: index + 1,
        id: ids[0],
        errors: [...new Set(errors)],
        item: errors.length === 0 && result.success ? result.data : undefined,
      };
    }),
  };
}

export function importChoice(
  item: StudioFileItem,
  expectedRevision: string | null,
): StudioImportChoice {
  const { status, tags, ...fields } = item;
  return {
    item: { ...fields, status: status === "done" ? "completed" : status },
    tagNames: tags,
    expectedRevision,
  };
}

export function serializeStudioFile(
  records: readonly { item: StudioContent; tagNames: string[] }[],
) {
  const items = records.map(({ item, tagNames }) => ({
    id: item.id,
    status: item.status === "completed" ? "done" : item.status,
    title: item.title,
    description: item.description,
    body: item.body,
    tags: tagNames,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
    reviewDate: item.reviewDate,
    publicationDate: item.publicationDate,
  }));
  return JSON.stringify({ format, version: 1, items }, null, 2) + "\n";
}
