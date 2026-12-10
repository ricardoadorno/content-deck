import type Dexie from "dexie";
import type { Table } from "dexie";

export type Tag = {
  id: string;
  name: string;
  nameKey: string;
};

export const tagsSchema = { tags: "id,&nameKey" };

export class InvalidTagNameError extends Error {}

function prepareName(input: string) {
  const name = input.trim().normalize("NFC");
  if (!name) throw new InvalidTagNameError("Informe o nome da tag.");
  return { name, nameKey: name.toLowerCase().normalize("NFC") };
}

export function createTagStore(db: Dexie) {
  const tags = db.table<Tag, string>("tags");

  return {
    list: (): Promise<Tag[]> => tags.orderBy("nameKey").toArray(),
    read: (id: string): Promise<Tag | undefined> => tags.get(id),

    async readByIds(ids: readonly string[]): Promise<Tag[]> {
      const records = await tags.bulkGet([...new Set(ids)]);
      return records.filter((tag) => tag !== undefined);
    },

    withOwnerTransaction<T>(
      mode: "r" | "rw",
      owner: Table,
      run: () => Promise<T>,
    ): Promise<T> {
      return db.transaction(mode, owner, tags, run);
    },

    async resolveNames(names: readonly string[]): Promise<Tag[]> {
      const unique = new Map<string, ReturnType<typeof prepareName>>();
      for (const input of names) {
        const prepared = prepareName(input);
        if (!unique.has(prepared.nameKey))
          unique.set(prepared.nameKey, prepared);
      }

      return db.transaction("rw", tags, async () => {
        const resolved: Tag[] = [];
        for (const prepared of unique.values()) {
          const existing = await tags.get({ nameKey: prepared.nameKey });
          if (existing) {
            resolved.push(existing);
          } else {
            const tag = { id: crypto.randomUUID(), ...prepared };
            await tags.add(tag);
            resolved.push(tag);
          }
        }
        return resolved;
      });
    },

    async rename(
      id: string,
      input: string,
    ): Promise<{
      kind: "saved" | "missing" | "invalid" | "collision";
    }> {
      try {
        const prepared = prepareName(input);
        return await db.transaction("rw", tags, async () => {
          const current = await tags.get(id);
          if (!current) return { kind: "missing" };
          if (current.name === prepared.name) return { kind: "saved" };
          const existing = await tags.get({ nameKey: prepared.nameKey });
          if (existing && existing.id !== id) return { kind: "collision" };
          await tags.put({ id, ...prepared });
          return { kind: "saved" };
        });
      } catch (error) {
        if (error instanceof InvalidTagNameError) return { kind: "invalid" };
        throw error;
      }
    },
  };
}

export type TagStore = ReturnType<typeof createTagStore>;
