import type Dexie from "dexie";
import { InvalidTagNameError, type TagStore } from "../tags";

export type WritingFields = {
  title: string;
  description: string;
  body: string;
};

export type StudioContent = WritingFields & {
  id: string;
  revision: string;
  status: "draft" | "review" | "completed";
  tagIds: string[];
  createdAt?: string;
  updatedAt?: string;
  reviewDate?: string;
  publicationDate?: string;
};

export type StudioImportChoice = {
  item: Omit<StudioContent, "revision" | "tagIds">;
  tagNames: readonly string[];
  expectedRevision: string | null;
};

type StorageFailure = {
  kind: "storage";
  category: "abort" | "quota" | "unavailable" | "unexpected";
  retryable: boolean;
};

export type SaveResult =
  | { kind: "saved"; item: StudioContent }
  | { kind: "missing" | "invalid" }
  | { kind: "locked" | "conflict"; item: StudioContent }
  | StorageFailure;

export type TagAssociationResult = SaveResult | { kind: "tag-missing" };

export type StudioTransition = "send-to-review" | "complete" | "reopen";

const transitionSource = {
  "send-to-review": "draft",
  complete: "review",
  reopen: "completed",
} satisfies Record<StudioTransition, StudioContent["status"]>;

function isCivilDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date.startsWith("0000"))
    return false;
  const parsed = new Date(`${date}T00:00:00.000Z`);
  return (
    !Number.isNaN(parsed.valueOf()) &&
    parsed.toISOString().slice(0, 10) === date
  );
}

export const studioSchema = { contents: "id" };

export const writingKeys = ["title", "description", "body"] as const;

export function storageFailure(error: unknown): StorageFailure {
  const name =
    error instanceof Error || error instanceof DOMException
      ? error.name
      : undefined;
  switch (name) {
    case "AbortError":
      return { kind: "storage", category: "abort", retryable: true };
    case "QuotaExceededError":
      return { kind: "storage", category: "quota", retryable: false };
    case "DatabaseClosedError":
    case "OpenFailedError":
    case "MissingAPIError":
    case "InvalidStateError":
      return { kind: "storage", category: "unavailable", retryable: false };
    default:
      return { kind: "storage", category: "unexpected", retryable: false };
  }
}

export function createStudioStore(db: Dexie, now: () => Date, tags: TagStore) {
  const contents = db.table<StudioContent, string>("contents");

  async function saveTag(
    id: string,
    expectedRevision: string,
    resolveTagId: () => Promise<string | undefined>,
    associated: boolean,
  ): Promise<TagAssociationResult> {
    try {
      return await tags.withOwnerTransaction("rw", contents, async () => {
        const current = await contents.get(id);
        if (!current) return { kind: "missing" };
        if (current.revision !== expectedRevision)
          return { kind: "conflict", item: current };
        const tagId = await resolveTagId();
        if (!tagId) return { kind: "tag-missing" };

        const previousIds = new Set(current.tagIds);
        if (previousIds.has(tagId) === associated)
          return { kind: "saved", item: current };
        if (associated) previousIds.add(tagId);
        else previousIds.delete(tagId);
        const item = {
          ...current,
          tagIds: [...previousIds],
          revision: crypto.randomUUID(),
        };
        await contents.put(item);
        return { kind: "saved", item };
      });
    } catch (error) {
      if (error instanceof InvalidTagNameError) return { kind: "invalid" };
      return storageFailure(error);
    }
  }

  return {
    read: (id: string): Promise<StudioContent | undefined> => contents.get(id),
    list: (): Promise<StudioContent[]> => contents.toArray(),
    readMany: (
      ids: readonly string[],
    ): Promise<(StudioContent | undefined)[]> => contents.bulkGet([...ids]),

    async create(): Promise<
      { kind: "created"; item: StudioContent } | StorageFailure
    > {
      try {
        const item: StudioContent = {
          id: crypto.randomUUID(),
          revision: crypto.randomUUID(),
          status: "draft",
          title: "",
          description: "",
          body: "",
          tagIds: [],
          createdAt: now().toISOString(),
        };
        await contents.add(item);
        return { kind: "created", item };
      } catch (error) {
        return storageFailure(error);
      }
    },

    async saveWriting(
      id: string,
      expectedRevision: string,
      changes: Partial<WritingFields>,
    ): Promise<SaveResult> {
      if (
        Object.entries(changes).some(
          ([key, value]) =>
            !writingKeys.some((field) => field === key) ||
            typeof value !== "string",
        )
      ) {
        return { kind: "invalid" };
      }

      try {
        return await db.transaction("rw", contents, async () => {
          const current = await contents.get(id);
          if (!current) return { kind: "missing" };
          if (current.status === "completed")
            return { kind: "locked", item: current };
          if (current.revision !== expectedRevision)
            return { kind: "conflict", item: current };

          if (
            writingKeys.every(
              (key) =>
                changes[key] === undefined || changes[key] === current[key],
            )
          ) {
            return { kind: "saved", item: current };
          }

          const item = {
            ...current,
            ...changes,
            revision: crypto.randomUUID(),
            updatedAt: now().toISOString(),
          };
          await contents.put(item);
          return { kind: "saved", item };
        });
      } catch (error) {
        return storageFailure(error);
      }
    },

    async transition(
      id: string,
      expectedRevision: string,
      action: StudioTransition,
      date: string,
    ): Promise<SaveResult> {
      if (!Object.hasOwn(transitionSource, action) || !isCivilDate(date)) {
        return { kind: "invalid" };
      }
      try {
        return await db.transaction("rw", contents, async () => {
          const current = await contents.get(id);
          if (!current) return { kind: "missing" };
          if (current.revision !== expectedRevision)
            return { kind: "conflict", item: current };
          if (current.status !== transitionSource[action])
            return { kind: "locked", item: current };

          const item = { ...current, revision: crypto.randomUUID() };
          if (action === "complete") {
            item.status = "completed";
            item.publicationDate = date;
          } else {
            item.status = "review";
            item.reviewDate = date;
            delete item.publicationDate;
          }
          await contents.put(item);
          return { kind: "saved", item };
        });
      } catch (error) {
        return storageFailure(error);
      }
    },

    setTag(
      id: string,
      expectedRevision: string,
      tagId: string,
      associated: boolean,
    ) {
      return saveTag(
        id,
        expectedRevision,
        async () => (await tags.read(tagId))?.id,
        associated,
      );
    },

    createAndAssociateTag(id: string, expectedRevision: string, name: string) {
      return saveTag(
        id,
        expectedRevision,
        async () => {
          const [tag] = await tags.resolveNames([name]);
          return tag.id;
        },
        true,
      );
    },

    async confirmImport(
      choices: readonly StudioImportChoice[],
    ): Promise<
      | { kind: "saved"; count: number }
      | { kind: "stale"; ids: string[] }
      | { kind: "invalid" }
      | StorageFailure
    > {
      const ids = choices.map(({ item }) => item.id);
      if (new Set(ids).size !== ids.length) return { kind: "invalid" };

      try {
        return await tags.withOwnerTransaction("rw", contents, async () => {
          const locals = await contents.bulkGet(ids);
          const stale = choices
            .filter(({ expectedRevision }, index) => {
              const local = locals[index];
              return (
                (local?.revision ?? null) !== expectedRevision ||
                local?.status === "completed"
              );
            })
            .map(({ item }) => item.id);
          if (stale.length) return { kind: "stale", ids: stale };

          const records: StudioContent[] = [];
          for (const { item, tagNames } of choices) {
            const resolved = await tags.resolveNames(tagNames);
            records.push({
              ...item,
              revision: crypto.randomUUID(),
              tagIds: resolved.map(({ id }) => id),
            });
          }
          await contents.bulkPut(records);
          return { kind: "saved", count: records.length };
        });
      } catch (error) {
        if (error instanceof InvalidTagNameError) return { kind: "invalid" };
        return storageFailure(error);
      }
    },

    async readForExport(ids: readonly string[]): Promise<
      | {
          kind: "ready";
          records: { item: StudioContent; tagNames: string[] }[];
        }
      | { kind: "stale"; ids: string[] }
      | StorageFailure
    > {
      try {
        return await tags.withOwnerTransaction("r", contents, async () => {
          const unique = [...new Set(ids)];
          const locals = await contents.bulkGet(unique);
          const items = locals.filter((item) => item !== undefined);
          if (items.length !== unique.length) {
            return {
              kind: "stale",
              ids: unique.filter((_, index) => locals[index] === undefined),
            };
          }
          const tagIds = items.flatMap(({ tagIds }) => tagIds);
          const names = new Map(
            (await tags.readByIds(tagIds)).map(({ id, name }) => [id, name]),
          );
          const records = items.map((item) => ({
            item,
            tagNames: item.tagIds.flatMap((id) => {
              const name = names.get(id);
              return name === undefined ? [] : [name];
            }),
          }));
          return { kind: "ready", records };
        });
      } catch (error) {
        return storageFailure(error);
      }
    },
  };
}

export type StudioStore = ReturnType<typeof createStudioStore>;
