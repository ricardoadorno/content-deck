import { expect, test } from "@playwright/test";
import { newDraft, simulateQuotaError } from "./studio-test-support";

test("formata no mesmo campo e revela a fonte na seleção e no cursor", async ({
  page,
}) => {
  await newDraft(page);
  const body = page.getByRole("textbox", { name: "Corpo" });
  const heading = body.locator(".cm-line").first();
  const paragraph = body.locator(".cm-line").last();

  await body.pressSequentially("## Ideia");
  await body.press("Enter");
  await body.pressSequentially("**Texto**");
  await expect(heading).toHaveText("Ideia");
  await expect(heading).toHaveCSS("font-size", "24px");
  await body.press("ControlOrMeta+Home");
  await expect(heading).toHaveText("## Ideia");
  await expect(paragraph.locator("strong")).toHaveText("Texto");
  await body.press("ControlOrMeta+Shift+End");
  await expect(paragraph).toHaveText("**Texto**");
  await body.press("ControlOrMeta+Home");

  await body.press("Delete");
  await expect(heading).toHaveText("# Ideia");
  await expect(page.getByRole("status")).toHaveText("Salvo localmente");
  await body.press("ControlOrMeta+z");
  await expect(heading).toHaveText("## Ideia");
  await expect(page.getByRole("status")).toHaveText("Salvo localmente");

  await page.reload();
  await expect(heading).toHaveText("Ideia");
  await expect(heading).toHaveCSS("font-size", "24px");
  await expect(paragraph.locator("strong")).toHaveText("Texto");
  await body.press("ControlOrMeta+Home");
  await expect(heading).toHaveText("## Ideia");
  await body.press("ControlOrMeta+End");
  await expect(paragraph).toHaveText("**Texto**");
  await expect(page.getByRole("status")).toHaveText("Salvo localmente");
});

test("apresenta a fonte formatada em um conteúdo concluído", async ({
  page,
}) => {
  const url = await newDraft(page);
  const id = new URL(url).pathname.slice("/studio/".length);

  // Prepare a completed item ahead of the transition controls in TKT-001-03.
  await page.evaluate(async (id) => {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const open = indexedDB.open("content-deck");
      open.onsuccess = () => resolve(open.result);
      open.onerror = () => reject(open.error);
    });
    try {
      await new Promise<void>((resolve, reject) => {
        const transaction = db.transaction("contents", "readwrite");
        const contents = transaction.objectStore("contents");
        const read = contents.get(id);
        read.onsuccess = () => {
          const content = read.result as object;
          contents.put({
            ...content,
            body: "## Concluído",
            status: "completed",
            publicationDate: "2026-12-09",
            revision: crypto.randomUUID(),
          });
        };
        transaction.oncomplete = () => resolve();
        transaction.onabort = () => reject(transaction.error);
      });
    } finally {
      db.close();
    }
  }, id);

  await page.reload();
  const body = page.getByRole("textbox", { name: "Corpo" });
  const heading = body.locator(".cm-line");
  await expect(heading).toHaveText("Concluído");
  await expect(heading).toHaveCSS("font-size", "24px");
  await expect(body).toHaveAttribute("aria-readonly", "true");
  await expect(body).toHaveAttribute("contenteditable", "false");
});

test("observa o acervo em outra aba e preserva uma edição local em conflito", async ({
  page,
  context,
}) => {
  const url = await newDraft(page);
  const other = await context.newPage();
  await other.goto(url);
  const localTitle = page.getByRole("textbox", { name: "Título" });
  const otherTitle = other.getByRole("textbox", { name: "Título" });

  await otherTitle.fill("Confirmado em outra aba");
  await expect(other.getByRole("status")).toHaveText("Salvo localmente");
  await expect(localTitle).toHaveValue("Confirmado em outra aba");

  await simulateQuotaError(page);
  await localTitle.fill("Edição ainda pendente");
  await expect(page.getByRole("status")).toHaveText("Erro ao salvar");
  await otherTitle.fill("Nova versão confirmada");
  await expect(other.getByRole("status")).toHaveText("Salvo localmente");
  await expect(page.getByRole("status")).toHaveText(
    "Conteúdo alterado em outra aba",
  );
  await expect(localTitle).toHaveValue("Edição ainda pendente");

  await page
    .getByRole("navigation", { name: "Áreas" })
    .getByRole("link", { name: "Studio" })
    .click();
  await expect(page).toHaveURL(url);
  await other.reload();
  await expect(otherTitle).toHaveValue("Nova versão confirmada");
});

test("migra um rascunho existente e compartilha tags pelo ID entre abas", async ({
  page,
  context,
}) => {
  await page.goto("/verificacao");
  await page.evaluate(
    () =>
      new Promise<void>((resolve, reject) => {
        const request = indexedDB.open("content-deck", 10);
        request.onupgradeneeded = () =>
          request.result.createObjectStore("contents", { keyPath: "id" });
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const transaction = db.transaction("contents", "readwrite");
          transaction.objectStore("contents").add({
            id: "rascunho-v1",
            revision: "revisao-v1",
            title: "Rascunho existente",
            description: "",
            body: "",
            status: "draft",
            tagIds: [],
          });
          transaction.oncomplete = () => {
            db.close();
            resolve();
          };
          transaction.onabort = () => {
            db.close();
            reject(transaction.error);
          };
        };
      }),
  );
  await page.goto("/studio/rascunho-v1");
  const title = page.getByRole("textbox", { name: "Título" });
  await expect(title).toHaveValue("Rascunho existente");
  await page.getByRole("button", { name: "Criar tag" }).click();
  const name = page.getByRole("textbox", { name: "Nome da tag" });
  await expect(name).toBeFocused();
  await name.fill("  Café  ");
  await title.fill("Edição pendente ao associar");
  await page.getByRole("button", { name: "Criar e associar" }).click();
  const firstTag = page.getByRole("button", { name: "Café", exact: true });
  await expect(firstTag).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("status")).toHaveText("Salvo localmente");

  const other = await context.newPage();
  await other.clock.setFixedTime(new Date("2026-12-09T12:00:00Z"));
  await newDraft(other);
  const secondTag = other.getByRole("button", { name: "Café", exact: true });
  await expect(secondTag).toHaveAttribute("aria-pressed", "false");
  await secondTag.press("Space");
  await expect(secondTag).toHaveAttribute("aria-pressed", "true");
  await other.getByRole("button", { name: "Enviar para Revisão" }).click();
  await other.getByRole("button", { name: /\b9 de dezembro de 2026/i }).click();
  await other.getByRole("button", { name: "Concluir", exact: true }).click();
  await other
    .getByRole("button", { name: /\b10 de dezembro de 2026/i })
    .click();
  await expect(other.getByText("Conteúdo concluído.")).toBeVisible();

  await firstTag.dblclick();
  await expect(name).toHaveValue("Café");
  await expect(firstTag).toHaveCount(0);
  await name.fill("Café editorial");
  await name.press("Enter");
  const renamedOnFirst = page.getByRole("button", {
    name: "Café editorial",
    exact: true,
  });
  const renamedOnOther = other.getByRole("button", {
    name: "Café editorial",
    exact: true,
  });
  await expect(renamedOnFirst).toHaveAttribute("aria-pressed", "true");
  await expect(renamedOnFirst).toBeFocused();
  await expect(renamedOnOther).toHaveAttribute("aria-pressed", "true");
  await renamedOnOther.click();
  await expect(renamedOnOther).toHaveAttribute("aria-pressed", "false");
  await expect(renamedOnFirst).toHaveAttribute("aria-pressed", "true");
  await renamedOnOther.press("F2");
  const otherName = other.getByRole("textbox", { name: "Nome da tag" });
  await expect(otherName).toBeFocused();
  await otherName.press("Escape");
  await expect(renamedOnOther).toBeFocused();
  await renamedOnOther.press("Enter");
  await expect(renamedOnOther).toHaveAttribute("aria-pressed", "true");

  await page.reload();
  await expect(title).toHaveValue("Edição pendente ao associar");
  await expect(renamedOnFirst).toHaveAttribute("aria-pressed", "true");
});

test("edita a tag na posição do badge e confirma dois cliques em fila", async ({
  page,
}) => {
  await newDraft(page);
  const catalog = page.getByRole("region", { name: "Tags" });
  const create = catalog.getByRole("button", { name: "Criar tag" });
  const name = catalog.getByRole("textbox", { name: "Nome da tag" });
  for (const label of ["Alfa", "Beta"]) {
    await create.click();
    await name.fill(label);
    await catalog.getByRole("button", { name: "Criar e associar" }).click();
    await expect(catalog.getByRole("button", { name: label })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  }

  const alfa = catalog.getByRole("button", { name: "Alfa", exact: true });
  const beta = catalog.getByRole("button", { name: "Beta", exact: true });
  await alfa.dblclick();
  await expect(name).toBeFocused();
  await expect(alfa).toHaveCount(0);
  expect(
    await name.evaluate(
      (input) => input.closest("form")?.nextElementSibling?.textContent,
    ),
  ).toBe("Beta");
  await name.fill("Alfa editorial");
  await name.press("Enter");

  const renamed = catalog.getByRole("button", { name: "Alfa editorial" });
  await expect(renamed).toBeFocused();
  await expect(renamed).toHaveAttribute("aria-pressed", "true");
  await renamed.press("F2");
  await expect(name).toBeFocused();
  await name.press("Escape");
  await expect(renamed).toBeFocused();

  await page.evaluate(() => {
    const original = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (
      ...args: Parameters<typeof original>
    ) {
      const request = original.apply(this, args);
      if (this.name !== "contents") return request;

      IDBObjectStore.prototype.put = original;
      let released = false;
      document.addEventListener(
        "release-tag-write",
        () => {
          released = true;
        },
        { once: true },
      );
      const holdTransaction = () => {
        document.documentElement.dataset.tagWriteHeld = "true";
        if (!released) this.get("test-tag-commit").onsuccess = holdTransaction;
      };
      request.addEventListener("success", holdTransaction, { once: true });
      return request;
    };
  });

  await page.clock.install();
  await renamed.click();
  await page.clock.runFor(200);
  await beta.click();
  await page.clock.runFor(550);
  await expect(page.locator("html")).toHaveAttribute(
    "data-tag-write-held",
    "true",
  );
  await expect(renamed).toHaveAttribute("aria-pressed", "true");
  await expect(beta).toHaveAttribute("aria-pressed", "true");
  await page.evaluate(() =>
    document.dispatchEvent(new Event("release-tag-write")),
  );
  await expect(renamed).toHaveAttribute("aria-pressed", "false");
  await expect(beta).toHaveAttribute("aria-pressed", "false");

  await page.reload();
  await expect(renamed).toHaveAttribute("aria-pressed", "false");
  await expect(beta).toHaveAttribute("aria-pressed", "false");
});

test("persiste o clique simples ao voltar ao Studio após 100 ms", async ({
  page,
}) => {
  const url = await newDraft(page);
  await page.getByRole("textbox", { name: "Título" }).fill("Saída rápida");
  await page.getByRole("button", { name: "Criar tag" }).click();
  await page.getByRole("textbox", { name: "Nome da tag" }).fill("Alfa");
  await page.getByRole("button", { name: "Criar e associar" }).click();
  const tag = page.getByRole("button", { name: "Alfa", exact: true });
  await expect(tag).toHaveAttribute("aria-pressed", "true");

  await page.clock.install();
  await tag.click();
  await page.clock.runFor(100);
  await page
    .getByRole("navigation", { name: "Áreas" })
    .getByRole("link", { name: "Studio" })
    .click();
  await expect(page).toHaveURL("/");
  await page.goto(url);
  await expect(tag).toHaveAttribute("aria-pressed", "false");
});
