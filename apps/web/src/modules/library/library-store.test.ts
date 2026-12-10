import Dexie from "dexie";
import { IDBFactory, IDBKeyRange } from "fake-indexeddb";
import { expect, test } from "vitest";
import { createTagStore, tagsSchema } from "../tags";
import {
  createLibraryStore,
  librarySchema,
  type ImportChoice,
} from "./library-store";

test("conflito e cota preservam o lote inteiro e o catálogo", async () => {
  const db = new Dexie("library-store-test", {
    indexedDB: new IDBFactory(),
    IDBKeyRange,
  });
  db.version(1).stores({ ...tagsSchema, ...librarySchema });
  const tags = createTagStore(db);
  const library = createLibraryStore(db, tags);
  const first: ImportChoice = {
    id: "primeira",
    expectedRevision: null,
    content: { kind: "text", text: "Primeira referência" },
    tagNames: ["Existente"],
  };
  const second: ImportChoice = {
    id: "segunda",
    expectedRevision: null,
    content: { kind: "text", text: "Segunda referência" },
    tagNames: ["Nova"],
  };

  try {
    expect(await library.confirmImport([first])).toEqual({
      kind: "saved",
      count: 1,
    });
    const [item] = await library.readMany([first.id]);
    if (!item)
      throw new Error("Não foi possível preparar a primeira referência.");

    expect(await library.confirmImport([first, second])).toEqual({
      kind: "stale",
      ids: [first.id],
    });
    expect(await library.list()).toEqual([item]);
    expect((await tags.list()).map((tag) => tag.name)).toEqual(["Existente"]);

    db.table("libraryReferences").hook("creating", (id) => {
      if (id === "segunda")
        throw new Dexie.BulkError("Teste", {
          0: new DOMException("Teste", "QuotaExceededError"),
        });
    });
    expect(
      await library.confirmImport([
        {
          ...first,
          expectedRevision: item.revision,
          content: { kind: "text", text: "Substituição" },
        },
        second,
      ]),
    ).toEqual({ kind: "quota" });
    expect(await library.list()).toEqual([item]);
    expect((await tags.list()).map((tag) => tag.name)).toEqual(["Existente"]);
  } finally {
    db.close();
  }
});
