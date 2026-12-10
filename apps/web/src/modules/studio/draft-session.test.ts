import { afterEach, expect, test, vi } from "vitest";
import { DraftSession } from "./draft-session";
import type {
  SaveResult,
  StudioContent,
  TagAssociationResult,
} from "./studio-storage";

const draft: StudioContent = {
  id: "draft-1",
  revision: "r1",
  status: "draft",
  title: "",
  description: "",
  body: "",
  tagIds: [],
};

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

test("uma confirmação atrasada mantém pendente a edição mais recente", async () => {
  const first = { ...draft, title: "Primeiro", revision: "r2" };
  const second = { ...first, title: "Mais recente", revision: "r3" };
  let confirmFirst!: (result: SaveResult) => void;
  let confirmSecond!: (result: SaveResult) => void;
  const saveWriting = vi
    .fn()
    .mockReturnValueOnce(
      new Promise<SaveResult>((resolve) => {
        confirmFirst = resolve;
      }),
    )
    .mockReturnValueOnce(
      new Promise<SaveResult>((resolve) => {
        confirmSecond = resolve;
      }),
    );
  const session = new DraftSession(
    { saveWriting, read: async () => first },
    draft,
  );

  session.edit("title", "Primeiro");
  const flush = session.flush();
  session.edit("title", "Mais recente");
  expect(session.flush()).toBe(flush);
  expect(saveWriting).toHaveBeenCalledTimes(1);
  expect(saveWriting).toHaveBeenNthCalledWith(1, draft.id, "r1", {
    title: "Primeiro",
  });

  confirmFirst({ kind: "saved", item: first });
  await Promise.resolve();
  expect(saveWriting).toHaveBeenNthCalledWith(2, draft.id, "r2", {
    title: "Mais recente",
  });
  expect(session.getSnapshot()).toMatchObject({
    status: "pending",
    fields: { title: "Mais recente" },
  });

  confirmSecond({ kind: "saved", item: second });
  await expect(flush).resolves.toBe(true);
  expect(session.getSnapshot().status).toBe("saved");
});

test("repete apenas os dois abortamentos transitórios com a edição mais recente", async () => {
  vi.useFakeTimers();
  vi.spyOn(console, "warn").mockImplementation(() => undefined);
  const abort: SaveResult = {
    kind: "storage",
    category: "abort",
    retryable: true,
  };
  const saveWriting = vi.fn().mockResolvedValue(abort);
  const session = new DraftSession(
    { saveWriting, read: async () => draft },
    draft,
  );

  session.edit("body", "Primeiro");
  const flush = session.flush();
  await vi.advanceTimersByTimeAsync(149);
  expect(saveWriting).toHaveBeenCalledTimes(1);
  session.edit("body", "Mais recente");
  await vi.advanceTimersByTimeAsync(1);
  expect(saveWriting).toHaveBeenNthCalledWith(2, draft.id, "r1", {
    body: "Mais recente",
  });
  expect(session.getSnapshot().status).toBe("pending");

  await vi.advanceTimersByTimeAsync(499);
  expect(saveWriting).toHaveBeenCalledTimes(2);
  await vi.advanceTimersByTimeAsync(1);
  await expect(flush).resolves.toBe(false);
  expect(saveWriting).toHaveBeenCalledTimes(3);
  expect(session.getSnapshot()).toMatchObject({
    status: "error",
    fields: { body: "Mais recente" },
  });
});

test("um conflito real impede que uma associação em fila use a revisão concorrente", async () => {
  const remote = { ...draft, revision: "r2", tagIds: ["remota"] };
  let finishFirst!: (result: TagAssociationResult) => void;
  const first = new Promise<TagAssociationResult>((resolve) => {
    finishFirst = resolve;
  });
  const applyFirst = vi.fn(() => first);
  const applySecond = vi.fn();
  const session = new DraftSession(
    { saveWriting: vi.fn(), read: async () => remote },
    draft,
  );

  const firstChange = session.queueTagChange(applyFirst);
  const queuedChange = session.queueTagChange(applySecond);
  await vi.waitFor(() => expect(applyFirst).toHaveBeenCalledWith(draft));
  expect(applySecond).not.toHaveBeenCalled();

  const conflict = { kind: "conflict", item: remote } as const;
  finishFirst(conflict);
  await expect(firstChange).resolves.toEqual(conflict);
  await expect(queuedChange).resolves.toEqual(conflict);
  expect(session.getSnapshot().item).toEqual(remote);
  expect(applySecond).not.toHaveBeenCalled();
});
