import Dexie from "dexie";
import { InvalidTagNameError, type TagStore } from "../tags";
import type { LibraryImage } from "./library-media";

export type ReferenceContent = { title?: string } & (
  { kind: "text"; text: string } | LibraryImage
);

export type LibraryReference = ReferenceContent & {
  id: string;
  revision: string;
  tagIds: string[];
};

export type ImportChoice = {
  id: string;
  content: ReferenceContent;
  tagNames: string[];
  expectedRevision: string | null;
};

type ExportRecord = { reference: LibraryReference; tagNames: string[] };

export const librarySchema = { libraryReferences: "id" };

function storageFailure(error: unknown) {
  const failures = error instanceof Dexie.BulkError ? error.failures : [error];
  const quota = failures.some(
    (failure) =>
      failure instanceof Error && failure.name === "QuotaExceededError",
  );
  return { kind: quota ? "quota" : "storage-error" } as const;
}

function validContent(content: ReferenceContent) {
  return content.kind === "image" || content.text.trim().length > 0;
}

export function createLibraryStore(db: Dexie, tags: TagStore) {
  const references = db.table<LibraryReference, string>("libraryReferences");

  return {
    list: (): Promise<LibraryReference[]> => references.toArray(),
    readMany: (ids: string[]): Promise<(LibraryReference | undefined)[]> =>
      references.bulkGet(ids),
    async create(content: ReferenceContent, tagIds: string[]) {
      if (!validContent(content)) return { kind: "invalid" } as const;

      try {
        return await tags.withOwnerTransaction("rw", references, async () => {
          const selected = [...new Set(tagIds)];
          if ((await tags.readByIds(selected)).length !== selected.length)
            return { kind: "invalid" } as const;
          await references.add({
            ...content,
            id: crypto.randomUUID(),
            revision: crypto.randomUUID(),
            tagIds: selected,
          });
          return { kind: "saved" } as const;
        });
      } catch (error) {
        return storageFailure(error);
      }
    },
    async confirmImport(choices: ImportChoice[]) {
      const ids = choices.map(({ id }) => id);
      if (
        new Set(ids).size !== ids.length ||
        choices.some(({ content }) => !validContent(content))
      )
        return { kind: "invalid" } as const;

      try {
        return await tags.withOwnerTransaction("rw", references, async () => {
          const local = await references.bulkGet(ids);
          const stale = choices
            .filter(
              ({ expectedRevision }, index) =>
                (local[index]?.revision ?? null) !== expectedRevision,
            )
            .map(({ id }) => id);
          if (stale.length) return { kind: "stale", ids: stale } as const;

          const records: LibraryReference[] = [];
          for (const { id, content, tagNames } of choices) {
            const resolved = await tags.resolveNames(tagNames);
            records.push({
              ...content,
              id,
              revision: crypto.randomUUID(),
              tagIds: resolved.map((tag) => tag.id),
            });
          }

          await references.bulkPut(records);
          return { kind: "saved", count: records.length } as const;
        });
      } catch (error) {
        if (error instanceof InvalidTagNameError)
          return { kind: "invalid" } as const;
        return storageFailure(error);
      }
    },
    async readForExport(ids: string[]) {
      try {
        return await tags.withOwnerTransaction("r", references, async () => {
          const selected = [...new Set(ids)];
          const items = await references.bulkGet(selected);
          const stale = selected.filter((_, index) => !items[index]);
          if (stale.length) return { kind: "stale", ids: stale } as const;

          const present = items.filter((item) => item !== undefined);
          const catalog = await tags.readByIds(
            present.flatMap((item) => item.tagIds),
          );
          const names = new Map(catalog.map(({ id, name }) => [id, name]));
          const records: ExportRecord[] = present.map((reference) => ({
            reference,
            tagNames: reference.tagIds.flatMap((id) => {
              const name = names.get(id);
              return name === undefined ? [] : [name];
            }),
          }));
          return { kind: "ready", records } as const;
        });
      } catch (error) {
        return storageFailure(error);
      }
    },
  };
}

export type LibraryStore = ReturnType<typeof createLibraryStore>;
