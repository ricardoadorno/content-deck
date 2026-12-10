import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page, type TestInfo } from "@playwright/test";
import { selectionContents, selectionTags } from "./fixtures/studio-selection";

test.use({
  timezoneId: "America/Bahia",
  colorScheme: "light",
  viewport: { width: 1280, height: 900 },
});

async function prepareCollection(page: Page) {
  await page.goto("/");
  await expect(page.getByRole("table", { name: "Revisão" })).toBeVisible();
  await page.goto("/verificacao");
  // Set up records a user can receive via import, including missing timestamps.
  // Production reads the real local acervo from its normal public surface.
  await page.evaluate(
    ({ contents, tags }) =>
      new Promise<void>((resolve, reject) => {
        const request = indexedDB.open("content-deck");
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const write = db.transaction(["contents", "tags"], "readwrite");
          contents.forEach((item) => write.objectStore("contents").add(item));
          tags.forEach((tag) => write.objectStore("tags").add(tag));
          write.oncomplete = () => {
            db.close();
            resolve();
          };
          write.onabort = () => {
            db.close();
            reject(write.error);
          };
        };
      }),
    { contents: selectionContents, tags: selectionTags },
  );
  await page.goto("/");
}

async function capture(page: Page, testInfo: TestInfo, name: string) {
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await testInfo.attach(name, {
    body: await page.screenshot({ animations: "disabled", fullPage: true }),
    contentType: "image/png",
  });
}

const firstFive = [
  "Revisão 01",
  "Revisão 02",
  "Revisão 03",
  "Revisão 04",
  "Revisão 05",
];

test("VAL-002 organiza listas, filtra a Geral e restaura a configuração", async ({
  page,
  context,
}, testInfo) => {
  await page.clock.setFixedTime(new Date("2026-12-09T15:00:00Z"));
  await prepareCollection(page);

  const review = page.getByRole("region", { name: "Revisão", exact: true });
  const completed = page.getByRole("region", {
    name: "Concluídos",
    exact: true,
  });
  const drafts = page.getByRole("region", { name: "Rascunhos", exact: true });
  const general = page.getByRole("region", { name: "Busca", exact: true });
  const filters = general.getByRole("button", { name: "Filtros", exact: true });

  await expect(review.getByRole("link")).toHaveText(firstFive);
  await expect(
    review.getByRole("row").filter({ hasText: "Revisão 01" }),
  ).toContainText("Vencido");
  await expect(
    review.getByRole("row").filter({ hasText: "Revisão 05" }),
  ).toContainText("Próximo");
  await expect(completed.getByRole("link")).toHaveText([
    "Publicação futura",
    "Publicação no limite",
  ]);
  await expect(drafts.getByRole("link")).toHaveText([
    "Rascunho desta semana",
    "Rascunho no limite",
  ]);
  await expect(general.getByRole("link")).toHaveText([
    "Rascunho antes do limite",
    "Roteiro de edição anterior",
    "Roteiro de aula",
    "Rascunho sem data",
    "Roteiro de leitura",
  ]);
  const [reviewBox, completedBox, draftsBox, generalBox] = await Promise.all(
    [review, completed, drafts, general].map((section) =>
      section.boundingBox(),
    ),
  );
  expect(reviewBox!.y).toBe(completedBox!.y);
  expect(completedBox!.x).toBeGreaterThan(reviewBox!.x);
  expect(draftsBox!.y).toBeGreaterThan(reviewBox!.y);
  expect(draftsBox!.width).toBe(generalBox!.width);
  expect(draftsBox!.width).toBeGreaterThan(reviewBox!.width);

  await capture(page, testInfo, "studio-listas-iniciais");
  await expect(
    page.locator('[aria-label="Listas do Studio"]'),
  ).toHaveScreenshot("studio-listas-iniciais.png", {
    maxDiffPixelRatio: 0.002,
  });

  await review.getByRole("link", { name: "Revisão 01" }).hover();
  await expect(page.getByRole("tooltip")).toHaveText(
    "Roteiro priorizado para a próxima edição.",
  );
  await page.mouse.move(0, 0);
  await review.getByRole("button", { name: "Próxima" }).click();
  await expect(review.getByRole("link")).toHaveText(["Revisão 06"]);
  await expect(review.getByText("Próximo", { exact: true })).toHaveCount(0);
  await expect(general.getByRole("link", { name: "Revisão 06" })).toHaveCount(
    0,
  );
  await review.getByRole("button", { name: "Anterior" }).click();

  const search = general.getByRole("searchbox", {
    name: "Pesquisar conteúdos",
  });
  await filters.click();
  await search.fill("roteiro cafe");
  await expect(general.getByRole("link")).toHaveCount(3);
  await search.fill("CAFÉ Roteiro");
  await expect(general.getByRole("link")).toHaveCount(3);
  await general.getByRole("button", { name: "Rascunho", exact: true }).click();
  await expect(general.getByRole("link")).toHaveCount(2);
  await general.getByRole("button", { name: "Café", exact: true }).click();
  await general.getByRole("button", { name: "Pauta", exact: true }).click();
  await expect(general.getByRole("link")).toHaveText(["Roteiro de aula"]);
  await expect(review.getByRole("link", { name: "Revisão 01" })).toBeVisible();
  await capture(page, testInfo, "studio-filtros-abertos");

  const config = page.getByRole("button", { name: "Configurar listas" });
  await config.click();
  const dialog = page.getByRole("dialog", { name: "Configurar listas" });
  const completedCriteria = dialog.getByRole("button", {
    name: "Critérios de Concluídos",
  });
  const reviewCriteria = dialog.getByRole("button", {
    name: "Critérios de Revisão",
  });
  const reviewsInCompleted = dialog
    .getByRole("group", { name: "Estados em Concluídos" })
    .getByRole("checkbox", { name: "Revisão" });
  await expect(completedCriteria).toHaveAttribute("aria-expanded", "false");
  await expect(reviewCriteria).toHaveAttribute("aria-expanded", "false");
  await dialog.getByRole("button", { name: "Descer Concluídos" }).press("Tab");
  await expect(completedCriteria).toBeFocused();
  await expect(completedCriteria).toHaveCSS("box-shadow", /0px 0px 0px 2px/);
  await completedCriteria.press("Enter");
  await expect(completedCriteria).toHaveAttribute("aria-expanded", "true");
  await expect(reviewCriteria).toHaveAttribute("aria-expanded", "false");
  await reviewsInCompleted.check();
  await dialog.getByLabel("Recência em Concluídos").selectOption("all");
  const completedSize = dialog.getByLabel("Itens por página em Concluídos");
  await completedSize.selectOption("3");
  await completedCriteria.press("Space");
  await expect(completedCriteria).toHaveAttribute("aria-expanded", "false");
  await expect(reviewsInCompleted).toBeHidden();
  await page.keyboard.press("Tab");
  await expect(
    dialog.getByRole("button", { name: "Subir Rascunhos" }),
  ).toBeFocused();
  await completedCriteria.press("Enter");
  await expect(reviewsInCompleted).toBeChecked();
  await expect(completedSize).toHaveValue("3");
  await dialog.getByRole("button", { name: "Salvar preferências" }).click();
  await expect(completed.getByRole("link")).toHaveCount(3);
  await expect(review.getByRole("link")).toHaveText(firstFive);

  await config.click();
  await dialog.getByRole("button", { name: "Subir Concluídos" }).click();
  await dialog.getByRole("button", { name: "Salvar preferências" }).click();
  await expect(review.getByRole("link")).toHaveCount(0);
  await expect(completed.getByRole("link")).toHaveCount(3);
  await completed.getByRole("button", { name: "Próxima" }).click();
  await expect(completed.getByRole("link")).toHaveText([
    "Revisão 01",
    "Revisão 02",
    "Revisão 03",
  ]);
  await expect(general.getByRole("link")).toHaveText(["Roteiro de aula"]);

  await page.reload();
  await expect(completed.getByRole("link")).toHaveText([
    "Publicação futura",
    "Publicação no limite",
    "Roteiro de edição anterior",
  ]);
  await expect(review.getByRole("link")).toHaveCount(0);
  expect((await completed.boundingBox())!.x).toBeLessThan(
    (await review.boundingBox())!.x,
  );
  await expect(search).toHaveValue("CAFÉ Roteiro");
  await filters.click();
  for (const name of ["Rascunho", "Café", "Pauta"]) {
    await expect(
      general.getByRole("button", { name, exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
  }

  // Rename a selected tag through the editor on a second tab. The ID filter
  // still applies while the renamed label traverses the public catalog.
  const other = await context.newPage();
  await other.goto("/studio/rascunho-dois-filtros");
  await other.getByRole("button", { name: "Pauta", exact: true }).press("F2");
  const tagName = other.getByRole("textbox", { name: "Nome da tag" });
  await tagName.fill("Pauta editorial");
  await tagName.press("Enter");
  await expect(
    general.getByRole("button", { name: "Pauta editorial" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(general.getByRole("link")).toHaveText(["Roteiro de aula"]);
  await other.close();

  const link = completed.getByRole("link", { name: "Publicação futura" });
  await page.bringToFront();
  await config.focus();
  await page.keyboard.press("Tab");
  await expect(link).toBeFocused();
  await expect(page.getByRole("tooltip")).toHaveText(
    "Um texto finalizado com publicação planejada.",
  );
  await expect(link).toHaveAccessibleDescription(
    "Um texto finalizado com publicação planejada.",
  );
  await capture(page, testInfo, "studio-tooltip-teclado");

  await page.setViewportSize({ width: 320, height: 900 });
  await search.focus();
  await expect(search).toBeFocused();
  expect(await page.locator("html").evaluate((html) => html.scrollWidth)).toBe(
    320,
  );
  expect((await completed.boundingBox())!.width).toBe(
    (await review.boundingBox())!.width,
  );
  await expect(filters).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await capture(page, testInfo, "studio-listas-estreitas");

  await link.press("Enter");
  await expect(page).toHaveURL("/studio/publicacao-futura");
  await expect(page.getByRole("textbox", { name: "Título" })).toHaveValue(
    "Publicação futura",
  );

  await page
    .getByRole("navigation", { name: "Áreas" })
    .getByRole("link", { name: "Studio" })
    .click();
  await page.evaluate(() => document.documentElement.classList.add("dark"));
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  await config.click();
  await expect(completedCriteria).toHaveAttribute("aria-expanded", "false");
  await dialog.getByRole("button", { name: "Descer Concluídos" }).press("Tab");
  await expect(completedCriteria).toBeFocused();
  await expect(completedCriteria).toHaveCSS("box-shadow", /0px 0px 0px 2px/);
  await completedCriteria.press("Space");
  await expect(completedSize).toHaveValue("3");
  await expect(reviewCriteria).toHaveAttribute("aria-expanded", "false");
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("abre o mesmo item ao clicar na célula da data de revisão", async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date("2026-12-09T15:00:00Z"));
  await prepareCollection(page);
  const row = page
    .getByRole("row")
    .filter({ has: page.getByRole("link", { name: "Revisão 01" }) });
  await expect(row.getByRole("link")).toHaveAttribute(
    "href",
    "/studio/revisao-1",
  );
  await row.getByRole("cell", { name: /07\/12\/2026/ }).click();
  await expect(page).toHaveURL("/studio/revisao-1");
});

test("recalcula as janelas quando vira o dia local com o Studio aberto", async ({
  page,
}) => {
  await page.clock.install({ time: new Date("2026-12-09T02:30:00Z") });
  await prepareCollection(page);
  const drafts = page.getByRole("region", { name: "Rascunhos", exact: true });
  const general = page.getByRole("region", { name: "Busca", exact: true });
  const boundary = { name: "Rascunho antes do limite" };
  await expect(drafts.getByRole("link", boundary)).toBeVisible();
  await expect(general.getByRole("link", boundary)).toHaveCount(0);
  await page.clock.fastForward(31 * 60_000);
  await expect(drafts.getByRole("link", boundary)).toHaveCount(0);
  await expect(general.getByRole("link", boundary)).toBeVisible();
});
