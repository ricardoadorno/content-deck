import AxeBuilder from "@axe-core/playwright";
import {
  expect,
  test,
  type Locator,
  type Page,
  type TestInfo,
} from "@playwright/test";
import { newDraft, simulateQuotaError } from "./studio-test-support";

const fixedTime = new Date("2026-12-09T12:00:00Z");
const desktop = { width: 1280, height: 900 };
const mobile = { width: 320, height: 900 };

test.use({
  colorScheme: "light",
  locale: "pt-BR",
  timezoneId: "America/Bahia",
  viewport: desktop,
});

async function capture(target: Locator, name: string, testInfo: TestInfo) {
  await target.page().evaluate(async () => {
    await document.fonts.ready;
  });
  await testInfo.attach(name, {
    body: await target.screenshot({ animations: "disabled", caret: "hide" }),
    contentType: "image/png",
  });
}

function calendarDay(page: Page, day: number) {
  return page.getByRole("dialog").getByRole("button", {
    name: new RegExp(`\\b${day} de dezembro de 2026`, "i"),
  });
}

test("VAL-001 percorre a jornada de escrita revisão conclusão e reabertura", async ({
  page,
}, testInfo) => {
  await page.clock.setFixedTime(fixedTime);
  const url = await newDraft(page);
  const editor = page.getByRole("region", { name: "Editor de conteúdo" });
  const title = page.getByRole("textbox", { name: "Título" });
  const description = page.getByRole("textbox", { name: "Descrição" });
  const body = page.getByRole("textbox", { name: "Corpo" });
  const firstLine = body.locator(".cm-line").first();
  const metadata = page.getByRole("complementary", { name: "Metadados" });
  const badge = metadata.getByRole("status");
  const back = page
    .getByRole("navigation", { name: "Áreas" })
    .getByRole("link", { name: "Studio" });

  await title.fill("Roteiro da oficina");
  await description.fill("Notas para a próxima sessão de escrita.");
  await body.pressSequentially("## Ideia");
  await body.press("Enter");
  await expect(firstLine).toHaveText("Ideia");
  await expect(firstLine).toHaveCSS("font-size", "24px");
  await body.press("ControlOrMeta+Home");
  await expect(firstLine).toHaveText("## Ideia");
  await body.press("ControlOrMeta+End");
  await body.pressSequentially("Escrever o primeiro parágrafo.");

  const createTag = page.getByRole("button", { name: "Criar tag" });
  const tagName = page.getByRole("textbox", { name: "Nome da tag" });
  await createTag.click();
  await expect(tagName).toBeFocused();
  await tagName.fill("Oficina");
  await page.getByRole("button", { name: "Criar e associar" }).click();
  const originalTag = page.getByRole("button", {
    name: "Oficina",
    exact: true,
  });
  await expect(originalTag).toHaveAttribute("aria-pressed", "true");
  await originalTag.dblclick();
  await expect(tagName).toBeFocused();
  await expect(tagName).toHaveValue("Oficina");
  await tagName.fill("Oficina editorial");
  await tagName.press("Enter");
  const tag = page.getByRole("button", {
    name: "Oficina editorial",
    exact: true,
  });
  await expect(tag).toHaveAttribute("aria-pressed", "true");
  await expect(badge).toHaveText("Salvo localmente");
  await back.click();
  await expect(page).toHaveURL("/");
  await page.goto(url);
  await page.reload();
  await expect(title).toHaveValue("Roteiro da oficina");
  await expect(description).toHaveValue(
    "Notas para a próxima sessão de escrita.",
  );
  await expect(body.locator(".cm-line")).toHaveText([
    "Ideia",
    "Escrever o primeiro parágrafo.",
  ]);
  await body.press("ControlOrMeta+Home");
  await expect(firstLine).toHaveText("## Ideia");
  await expect(tag).toHaveAttribute("aria-pressed", "true");
  await expect(badge).toHaveText("Salvo localmente");
  await back.focus();
  await capture(editor, "editor-salvo", testInfo);

  const send = page.getByRole("button", { name: "Enviar para Revisão" });
  await send.press("Enter");
  const calendar = page.getByRole("dialog", { name: "Data de revisão" });
  await expect(send).toBeVisible();
  await expect(calendar).toBeVisible();
  await expect
    .poll(() =>
      calendar.evaluate((dialog) => dialog.contains(document.activeElement)),
    )
    .toBe(true);
  await capture(page.locator("body"), "calendario-revisao", testInfo);
  await calendarDay(page, 9).click();
  await expect(calendar).toBeHidden();
  await expect(
    metadata.locator("dd").filter({ hasText: /^Revisão$/ }),
  ).toBeVisible();
  await expect(
    metadata.locator("dt:text-is('Revisão') + dd time[datetime='2026-12-09']"),
  ).toBeVisible();

  await page.getByRole("button", { name: "Concluir", exact: true }).click();
  await expect(
    page.getByRole("dialog", { name: "Data de publicação" }),
  ).toBeVisible();
  await calendarDay(page, 8).click();
  await expect(metadata.getByText("Conteúdo concluído.")).toBeVisible();
  await expect(
    metadata.locator(
      "dt:text-is('Publicação') + dd time[datetime='2026-12-08']",
    ),
  ).toBeVisible();
  await expect(title).not.toBeEditable();
  await expect(description).not.toBeEditable();
  await expect(body).not.toBeEditable();
  await tag.press("Space");
  await expect(tag).toHaveAttribute("aria-pressed", "false");
  await tag.press("Space");
  await expect(tag).toHaveAttribute("aria-pressed", "true");
  await back.focus();
  await capture(editor, "editor-concluido", testInfo);
  await expect(editor).toHaveScreenshot("editor-concluido.png", {
    animations: "disabled",
    caret: "hide",
    maxDiffPixelRatio: 0.002,
  });

  await page.getByRole("button", { name: "Reabrir para Revisão" }).click();
  await expect(
    page.getByRole("dialog", { name: "Nova data de revisão" }),
  ).toBeVisible();
  await calendarDay(page, 10).click();
  await expect(
    metadata.locator("dt:text-is('Revisão') + dd time[datetime='2026-12-10']"),
  ).toBeVisible();
  await expect(metadata.getByText("Publicação", { exact: true })).toBeHidden();
  await expect(title).toBeEditable();
  await expect(description).toBeEditable();
  await expect(body).toBeEditable();
  await body.press("ControlOrMeta+End");
  await body.press("Enter");
  await body.pressSequentially("Edição depois de reabrir.");
  await expect(badge).toHaveText("Salvo localmente");
  await page.reload();
  await expect(body.locator(".cm-line").last()).toHaveText(
    "Edição depois de reabrir.",
  );
  await expect(body).toBeEditable();
  await expect(
    metadata.locator("dt:text-is('Revisão') + dd time[datetime='2026-12-10']"),
  ).toBeVisible();
  await expect(metadata.getByText("Publicação", { exact: true })).toBeHidden();
  await back.focus();
  await capture(editor, "editor-reaberto", testInfo);

  await page.setViewportSize(mobile);
  await expect(editor).toBeVisible();
  await expect(metadata).toBeVisible();
  expect(await page.locator("html").evaluate((html) => html.scrollWidth)).toBe(
    mobile.width,
  );
  await title.focus();
  await expect(title).toBeFocused();
  await capture(page.locator("body"), "editor-estreito", testInfo);
});

test("cria rascunhos distintos e recupera a edição integral gravada ao voltar", async ({
  page,
}) => {
  const first = await newDraft(page);
  await page
    .getByRole("navigation", { name: "Áreas" })
    .getByRole("link", { name: "Studio" })
    .click();
  const second = await newDraft(page);
  expect(first).not.toBe(second);

  const description = "Contexto extensivo. ".repeat(300);
  const body = "## Ideia\n\nFonte preservada.";
  const title = page.getByRole("textbox", { name: "Título" });
  const descriptionTrigger = page.getByRole("button", { name: "Descrição" });
  const descriptionField = page.getByRole("textbox", { name: "Descrição" });
  await expect(descriptionTrigger).toHaveAttribute("aria-expanded", "true");
  await title.fill("Rascunho 2");
  await title.press("Tab");
  await expect(descriptionTrigger).toBeFocused();
  await expect(descriptionTrigger).toHaveCSS("box-shadow", /0px 0px 0px 2px/);
  await descriptionField.fill(description);
  await descriptionTrigger.press("Space");
  await expect(descriptionTrigger).toHaveAttribute("aria-expanded", "false");
  await expect(descriptionField).toBeHidden();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("textbox", { name: "Corpo" })).toBeFocused();
  await descriptionTrigger.press("Enter");
  await expect(descriptionTrigger).toHaveAttribute("aria-expanded", "true");
  await expect(descriptionField).toHaveValue(description);
  await expect(page.getByRole("status")).toHaveText("Salvo localmente");
  await descriptionTrigger.press("Space");
  await page.getByRole("textbox", { name: "Corpo" }).fill(body);
  await expect(page.getByRole("status")).toHaveText("Salvamento pendente");
  await page
    .getByRole("navigation", { name: "Áreas" })
    .getByRole("link", { name: "Studio" })
    .press("Enter");
  await expect(page).toHaveURL("/");

  await page.goto(first);
  await expect(page.getByRole("textbox", { name: "Título" })).toHaveValue("");
  await page.goto(second);
  await page.reload();
  await expect(page.getByRole("textbox", { name: "Título" })).toHaveValue(
    "Rascunho 2",
  );
  await expect(page.getByRole("textbox", { name: "Descrição" })).toHaveValue(
    description,
  );
  const editor = page.getByRole("textbox", { name: "Corpo" });
  await expect(editor.locator(".cm-line")).toHaveText([
    "Ideia",
    "",
    "Fonte preservada.",
  ]);
  await editor.press("ControlOrMeta+Home");
  await expect(editor.locator(".cm-line").first()).toHaveText("## Ideia");
  await expect(page.getByRole("status")).toHaveText("Salvo localmente");
  await expect(page.getByText("Inclusão")).toBeVisible();
  await expect(page.getByText("Edição", { exact: true })).toBeVisible();

  await page.setViewportSize({ width: 320, height: 650 });
  expect(await page.locator("html").evaluate((html) => html.scrollWidth)).toBe(
    320,
  );
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

  await page.evaluate(() => document.documentElement.classList.add("dark"));
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  await title.press("Tab");
  await expect(descriptionTrigger).toBeFocused();
  await expect(descriptionTrigger).toHaveCSS("box-shadow", /0px 0px 0px 2px/);
  await descriptionTrigger.press("Space");
  await expect(descriptionField).toBeHidden();
  await descriptionTrigger.press("Enter");
  await expect(descriptionField).toHaveValue(description);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("conserva a edição e fica no editor quando a gravação ao voltar falha", async ({
  page,
}) => {
  const url = await newDraft(page);
  await simulateQuotaError(page);
  const title = page.getByRole("textbox", { name: "Título" });
  await title.fill("Manter em memória");
  await page
    .getByRole("navigation", { name: "Áreas" })
    .getByRole("link", { name: "Studio" })
    .click();
  await expect(page.getByRole("status")).toHaveText("Erro ao salvar");
  await expect(page).toHaveURL(url);
  await expect(title).toHaveValue("Manter em memória");

  await page.evaluate(() =>
    document.dispatchEvent(new Event("restore-local-write")),
  );
  await page.getByRole("button", { name: "Tentar salvar novamente" }).click();
  await expect(page.getByRole("status")).toHaveText("Salvo localmente");
  await page.reload();
  await expect(title).toHaveValue("Manter em memória");
});

test("aplica datas civis pelo calendário e reabre a escrita só após confirmar", async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date("2026-12-09T12:00:00Z"));
  await newDraft(page);
  const send = page.getByRole("button", { name: "Enviar para Revisão" });
  const title = page.getByRole("textbox", { name: "Título" });
  const description = page.getByRole("textbox", { name: "Descrição" });
  const body = page.getByRole("textbox", { name: "Corpo" });
  const date = (day: number) =>
    page.getByRole("button", {
      name: new RegExp(`\\b${day} de dezembro de 2026`, "i"),
    });

  await send.press("Enter");
  await expect(
    page.getByRole("dialog", { name: "Data de revisão" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(send).toBeFocused();
  await expect(page.getByText("Rascunho", { exact: true })).toBeVisible();

  await simulateQuotaError(page);
  await title.fill("Texto pendente para revisão");
  await send.click();
  await date(9).click();
  await expect(
    page.getByRole("complementary", { name: "Metadados" }).getByRole("status"),
  ).toHaveText("Erro ao salvar");
  await expect(title).toHaveValue("Texto pendente para revisão");
  await expect(send).toBeEnabled();
  await page.evaluate(() =>
    document.dispatchEvent(new Event("restore-local-write")),
  );
  await send.click();
  await date(9).click();
  await expect(
    page.locator("dt:text-is('Revisão') + dd time[datetime='2026-12-09']"),
  ).toBeVisible();

  const complete = page.getByRole("button", { name: "Concluir", exact: true });
  await complete.click();
  await date(8).click();
  await expect(page.getByText("Conteúdo concluído.")).toBeVisible();
  await expect(
    page.locator("dt:text-is('Publicação') + dd time[datetime='2026-12-08']"),
  ).toBeVisible();
  await expect(title).not.toBeEditable();
  await expect(description).not.toBeEditable();
  await expect(body).not.toBeEditable();

  await page.reload();
  await expect(title).toHaveValue("Texto pendente para revisão");
  await page.getByRole("button", { name: "Reabrir para Revisão" }).click();
  await date(10).click();
  await expect(
    page.locator("dt:text-is('Revisão') + dd time[datetime='2026-12-10']"),
  ).toBeVisible();
  await expect(page.getByText("Publicação", { exact: true })).toBeHidden();
  await expect(title).toBeEditable();
  await expect(description).toBeEditable();
  await expect(body).toBeEditable();

  await complete.click();
  await date(11).click();
  await expect(
    page.locator("dt:text-is('Publicação') + dd time[datetime='2026-12-11']"),
  ).toBeVisible();
  await expect(title).not.toBeEditable();
});

test("mantém o badge pendente até a última confirmação do IndexedDB", async ({
  page,
}) => {
  await newDraft(page);
  await page.evaluate(() => {
    const original = IDBObjectStore.prototype.put;
    let writes = 0;
    IDBObjectStore.prototype.put = function (
      ...parameters: Parameters<typeof original>
    ) {
      const request = original.apply(this, parameters);
      if (this.name !== "contents" || writes === 2) return request;

      let released = false;
      writes += 1;
      document.documentElement.dataset.studioWriteHeld = String(writes);
      document.addEventListener(
        "release-studio-write",
        () => {
          released = true;
        },
        { once: true },
      );

      // Chain real requests so Chromium cannot commit until the test releases it.
      const holdTransaction = () => {
        if (!released)
          this.get("test-pending-commit").onsuccess = holdTransaction;
      };
      request.addEventListener("success", holdTransaction, { once: true });
      return request;
    };
  });

  const html = page.locator("html");
  const title = page.getByRole("textbox", { name: "Título" });
  const description = page.getByRole("textbox", { name: "Descrição" });
  const descriptionTrigger = page.getByRole("button", { name: "Descrição" });
  const badge = page
    .getByRole("complementary", { name: "Metadados" })
    .getByRole("status");
  const release = () =>
    page.evaluate(() =>
      document.dispatchEvent(new Event("release-studio-write")),
    );

  await title.fill("Primeira edição");
  await expect(html).toHaveAttribute("data-studio-write-held", "1");
  await title.fill("Edição mais recente");
  await description.fill("Descrição editada durante a primeira gravação");
  await descriptionTrigger.press("Space");
  await expect(description).toBeHidden();
  await expect(badge).toHaveText("Salvamento pendente");
  await descriptionTrigger.press("Enter");
  await expect(description).toHaveValue(
    "Descrição editada durante a primeira gravação",
  );
  await expect(badge).toHaveText("Salvamento pendente");
  await release();
  await expect(html).toHaveAttribute("data-studio-write-held", "2");
  await expect(badge).toHaveText("Salvamento pendente");
  await expect(title).toHaveValue("Edição mais recente");
  await release();
  await expect(badge).toHaveText("Salvo localmente");

  await page.reload();
  await expect(title).toHaveValue("Edição mais recente");
  await expect(description).toHaveValue(
    "Descrição editada durante a primeira gravação",
  );
});

test("navega à Library após salvar título longo e descrição recolhida", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  const url = await newDraft(page);
  const title = page.getByRole("textbox", { name: "Título" });
  const description = page.getByRole("textbox", { name: "Descrição" });
  const toggle = page.getByRole("button", { name: "Descrição" });
  const longTitle =
    "Um título comprido sobre a criação de um repertório de ideias e a escrita de novos projetos ".repeat(
      4,
    );
  await title.fill(longTitle);
  await description.fill(
    "Uma descrição que permanece disponível após recolher.",
  );
  await expect(title).toHaveJSProperty(
    "scrollHeight",
    await title.evaluate((element) => element.clientHeight),
  );
  await toggle.click();
  await expect(toggle).toBeFocused();
  await expect(description).toBeHidden();
  await page
    .getByRole("navigation", { name: "Áreas" })
    .getByRole("link", { name: "Library" })
    .click();
  await expect(page).toHaveURL("/library");
  await page.goto(url);
  await expect(title).toHaveValue(longTitle);
  await expect(description).toHaveValue(
    "Uma descrição que permanece disponível após recolher.",
  );
  expect(
    await page.locator("html").evaluate((element) => element.scrollWidth),
  ).toBe(320);
});

test("controle da descrição responde ao toque quando recolhido", async ({
  browser,
}) => {
  const context = await browser.newContext({
    baseURL: "http://127.0.0.1:4173",
    viewport: mobile,
    hasTouch: true,
    isMobile: true,
  });
  const page = await context.newPage();
  await newDraft(page);
  const toggle = page.getByRole("button", { name: "Descrição" });
  const description = page.getByRole("textbox", { name: "Descrição" });
  await description.fill("Texto preservado ao toque");
  await toggle.tap();
  await expect(description).toBeHidden();
  await toggle.tap();
  await expect(description).toHaveValue("Texto preservado ao toque");
  await context.close();
});

test("tags no painel mantêm contraste e seleção em temas claro e escuro", async ({
  page,
}) => {
  await page.setViewportSize(mobile);
  await newDraft(page);
  const catalog = page.getByRole("region", { name: "Tags" });
  for (const label of ["Escrita", "Ideias", "Pesquisa"]) {
    await catalog.getByRole("button", { name: "Criar tag" }).click();
    await catalog.getByRole("textbox", { name: "Nome da tag" }).fill(label);
    await catalog.getByRole("button", { name: "Criar e associar" }).click();
    await expect(
      catalog.getByRole("button", { name: label, exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
  }
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.evaluate(async () => {
    document.documentElement.classList.add("dark");
    await Promise.allSettled(
      document.getAnimations().map((animation) => animation.finished),
    );
  });
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  expect(
    await page.locator("html").evaluate((element) => element.scrollWidth),
  ).toBe(mobile.width);
});
