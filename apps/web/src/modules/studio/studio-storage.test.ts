import Dexie from "dexie";
import { IDBFactory, IDBKeyRange } from "fake-indexeddb";
import { expect, test } from "vitest";
import { createTagStore, tagsSchema } from "../tags";
import {
  createStudioStore,
  studioSchema,
  type StudioContent,
} from "./studio-storage";

test("grava apenas a revisão esperada e preserva o texto de conteúdo concluído", async () => {
  const indexedDB = new IDBFactory();
  const db = new Dexie("studio-storage-test", { indexedDB, IDBKeyRange });
  db.version(1).stores({ ...studioSchema, ...tagsSchema });
  const now = new Date("2026-12-09T12:00:00Z");
  const studio = createStudioStore(db, () => now, createTagStore(db));

  try {
    const created = await studio.create();
    if (created.kind !== "created")
      throw new Error("Falha ao preparar rascunho.");
    const { item } = created;
    await expect(
      studio.saveWriting(item.id, item.revision, { title: "" }),
    ).resolves.toEqual({
      kind: "saved",
      item,
    });

    const results = await Promise.all([
      studio.saveWriting(item.id, item.revision, { title: "Primeiro" }),
      studio.saveWriting(item.id, item.revision, { body: "Concorrente" }),
    ]);
    expect(results).toEqual([
      {
        kind: "saved",
        item: expect.objectContaining({
          title: "Primeiro",
          updatedAt: now.toISOString(),
        }),
      },
      {
        kind: "conflict",
        item: expect.objectContaining({ title: "Primeiro", body: "" }),
      },
    ]);

    const confirmed = await studio.read(item.id);
    const completed: StudioContent = {
      ...item,
      ...confirmed,
      status: "completed",
      revision: "concluído",
      publicationDate: "2026-12-09",
    };
    await db.table("contents").put(completed);
    await expect(
      studio.saveWriting(item.id, completed.revision, { title: "Atrasado" }),
    ).resolves.toEqual({
      kind: "locked",
      item: completed,
    });
    await expect(studio.read(item.id)).resolves.toEqual(completed);
  } finally {
    db.close();
  }
});

test("transições exigem estado e revisão atuais e gravam datas civis juntas", async () => {
  const indexedDB = new IDBFactory();
  const db = new Dexie("studio-transition-test", { indexedDB, IDBKeyRange });
  db.version(1).stores({ ...studioSchema, ...tagsSchema });
  const studio = createStudioStore(
    db,
    () => new Date("2026-12-09T12:00:00Z"),
    createTagStore(db),
  );

  try {
    const created = await studio.create();
    if (created.kind !== "created")
      throw new Error("Falha ao preparar rascunho.");
    const { id, revision } = created.item;
    await expect(
      studio.transition(id, revision, "send-to-review", "2026-02-29"),
    ).resolves.toEqual({ kind: "invalid" });
    await expect(
      studio.transition(id, revision, "complete", "2026-12-10"),
    ).resolves.toEqual({
      kind: "locked",
      item: created.item,
    });
    const review = await studio.transition(
      id,
      revision,
      "send-to-review",
      "2024-02-29",
    );
    if (review.kind !== "saved")
      throw new Error("Falha ao enviar para revisão.");
    expect(review.item).toMatchObject({
      status: "review",
      reviewDate: "2024-02-29",
    });
    expect(review.item.updatedAt).toBeUndefined();
    await expect(
      studio.transition(id, revision, "complete", "2026-12-10"),
    ).resolves.toEqual({
      kind: "conflict",
      item: review.item,
    });
    const complete = await studio.transition(
      id,
      review.item.revision,
      "complete",
      "2026-12-10",
    );
    if (complete.kind !== "saved") throw new Error("Falha ao concluir.");
    expect(complete.item).toMatchObject({
      status: "completed",
      reviewDate: "2024-02-29",
      publicationDate: "2026-12-10",
    });
    await expect(
      studio.saveWriting(id, review.item.revision, { title: "Atrasado" }),
    ).resolves.toEqual({
      kind: "locked",
      item: complete.item,
    });
    const reopen = await studio.transition(
      id,
      complete.item.revision,
      "reopen",
      "2026-12-11",
    );
    if (reopen.kind !== "saved") throw new Error("Falha ao reabrir.");
    expect(reopen.item).toMatchObject({
      status: "review",
      reviewDate: "2026-12-11",
      title: "",
    });
    expect(reopen.item).not.toHaveProperty("publicationDate");
    await expect(studio.read(id)).resolves.toEqual(reopen.item);
  } finally {
    db.close();
  }
});

test("resolve nomes com unicidade, conserva vínculos e desfaz criação se a associação falhar", async () => {
  const indexedDB = new IDBFactory();
  const db = new Dexie("studio-tags-test", { indexedDB, IDBKeyRange });
  db.version(1).stores({ ...studioSchema, ...tagsSchema });
  const tags = createTagStore(db);
  const studio = createStudioStore(
    db,
    () => new Date("2026-12-09T12:00:00Z"),
    tags,
  );

  try {
    const created = await studio.create();
    if (created.kind !== "created")
      throw new Error("Falha ao preparar rascunho.");
    const { id, revision } = created.item;
    const associated = await studio.createAndAssociateTag(
      id,
      revision,
      "  Cafe\u0301  ",
    );
    if (associated.kind !== "saved") throw new Error("Falha ao associar.");
    const [tagId] = associated.item.tagIds;
    const [resolved] = await tags.resolveNames([
      "CAFÉ",
      "café",
      "  Cafe\u0301  ",
    ]);
    expect(resolved).toEqual({ id: tagId, name: "Café", nameKey: "café" });
    const [different] = await tags.resolveNames(["Cafe"]);
    expect(different.id).not.toBe(tagId);
    await expect(tags.rename(tagId, "cafe")).resolves.toEqual({
      kind: "collision",
    });
    await expect(tags.rename(tagId, "CAFÉ")).resolves.toEqual({
      kind: "saved",
    });
    await expect(tags.readByIds([tagId, tagId, "missing"])).resolves.toEqual([
      { id: tagId, name: "CAFÉ", nameKey: "café" },
    ]);
    await expect(
      studio.setTag(id, associated.item.revision, tagId, true),
    ).resolves.toEqual(associated);
    await expect(
      studio.createAndAssociateTag(id, revision, "Não criar"),
    ).resolves.toEqual({
      kind: "conflict",
      item: associated.item,
    });

    db.table("contents").hook("updating", () => {
      throw new DOMException("Teste", "QuotaExceededError");
    });
    await expect(
      studio.createAndAssociateTag(
        id,
        associated.item.revision,
        "Tag desfeita",
      ),
    ).resolves.toMatchObject({
      kind: "storage",
      category: "quota",
    });
    await expect(tags.list()).resolves.toHaveLength(2);
    await expect(studio.read(id)).resolves.toEqual(associated.item);
  } finally {
    db.close();
  }
});

test("confirma importação contra revisões atuais e desfaz todo o lote se a escrita falhar", async () => {
  const indexedDB = new IDBFactory();
  const db = new Dexie("studio-import-test", { indexedDB, IDBKeyRange });
  db.version(1).stores({ ...studioSchema, ...tagsSchema });
  const tags = createTagStore(db);
  const studio = createStudioStore(
    db,
    () => new Date("2026-12-09T12:00:00Z"),
    tags,
  );

  try {
    const item = {
      id: "entrada-1",
      status: "draft" as const,
      title: "Arquivo",
      description: "",
      body: "## Título",
    };
    const first = { item, tagNames: ["Primeira"], expectedRevision: null };
    const second = {
      item: { ...item, id: "entrada-2" },
      tagNames: ["Segunda"],
      expectedRevision: null,
    };
    const complete = {
      item: {
        ...item,
        id: "concluido",
        status: "completed" as const,
        publicationDate: "2026-12-11",
      },
      tagNames: [],
      expectedRevision: null,
    };
    await expect(studio.confirmImport([complete])).resolves.toEqual({
      kind: "saved",
      count: 1,
    });
    const local = await studio.read(complete.item.id);
    if (!local) throw new Error("Falha ao preparar conteúdo concluído.");
    // A mesma revisão ainda está protegida se o estado local for Concluído.
    await expect(
      studio.confirmImport([
        first,
        {
          ...first,
          item: { ...item, id: complete.item.id },
          expectedRevision: local.revision,
        },
      ]),
    ).resolves.toEqual({ kind: "stale", ids: [complete.item.id] });
    await expect(tags.list()).resolves.toEqual([]);
    await expect(studio.read(first.item.id)).resolves.toBeUndefined();

    const reopened = await studio.transition(
      local.id,
      local.revision,
      "reopen",
      "2026-12-12",
    );
    if (reopened.kind !== "saved")
      throw new Error("Falha ao reabrir conteúdo.");
    await expect(
      studio.confirmImport([
        first,
        {
          ...first,
          item: { ...item, id: local.id },
          expectedRevision: local.revision,
        },
      ]),
    ).resolves.toEqual({ kind: "stale", ids: [local.id] });
    await expect(studio.read(first.item.id)).resolves.toBeUndefined();

    db.table("contents").hook("creating", (id) => {
      if (id === second.item.id)
        throw new DOMException("Teste", "QuotaExceededError");
    });
    await expect(studio.confirmImport([first, second])).resolves.toMatchObject({
      kind: "storage",
      category: "quota",
    });
    await expect(tags.list()).resolves.toEqual([]);
    await expect(studio.list()).resolves.toEqual([reopened.item]);
    await expect(
      studio.readForExport([complete.item.id, second.item.id]),
    ).resolves.toEqual({ kind: "stale", ids: [second.item.id] });
  } finally {
    db.close();
  }
});
