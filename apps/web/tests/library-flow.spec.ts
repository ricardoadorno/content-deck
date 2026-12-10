import AxeBuilder from "@axe-core/playwright";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import {
  expect,
  test,
  type Locator,
  type Page,
  type TestInfo,
} from "@playwright/test";
import { newDraft } from "./studio-test-support";

const colorScheme = "light";
const viewport = { width: 1360, height: 900 };
const timezoneId = "America/Bahia";
const imageFixture = fileURLToPath(
  new URL("./fixtures/library-synthetic.png", import.meta.url),
);
const conflictFixture = new URL(
  "./fixtures/library-conflicts.json",
  import.meta.url,
);
const text =
  "Referência de escrita para a oficina.\n\nIdeias, ritmo e imagens para retomar no próximo encontro.";
const originalTag = "Pesquisa";
const renamedTag = "Pesquisa editorial";

test.use({ colorScheme, viewport, timezoneId });

function mural(page: Page) {
  return page.getByRole("list", { name: "Mural de referências" });
}

async function openDialog(page: Page, name: string) {
  await page.getByRole("button", { name, exact: true }).click();
  const dialog = page.getByRole("dialog", { name });
  await expect(dialog).toBeVisible();
  return dialog;
}

async function loadLibraryFile(dialog: Locator, source: string) {
  await dialog.getByLabel("Arquivo da Library").setInputFiles({
    name: "referencias.json",
    mimeType: "application/json",
    buffer: Buffer.from(source),
  });
}

function envelope(references: unknown[]) {
  return JSON.stringify({
    format: "content-deck.library",
    version: 1,
    references,
  });
}

async function capture(
  page: Page,
  locator: Locator,
  info: TestInfo,
  name: string,
) {
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await info.attach(name, {
    body: await locator.screenshot({ animations: "disabled" }),
    contentType: "image/png",
  });
}

async function addText(
  page: Page,
  content: string,
  title?: string,
  tag?: string,
) {
  const dialog = await openDialog(page, "Adicionar referência");
  if (title)
    await dialog
      .getByRole("textbox", { name: "Título (opcional)" })
      .fill(title);
  await dialog
    .getByRole("textbox", { name: "Texto da referência" })
    .fill(content);
  if (tag)
    await dialog.getByRole("checkbox", { name: tag, exact: true }).click();
  await dialog.getByRole("button", { name: "Guardar referência" }).click();
  await expect(dialog).toBeHidden();
}

async function expectImage(card: Locator, width: number, height: number) {
  const image = card.getByRole("img");
  await expect(image).toBeVisible();
  await expect
    .poll(() =>
      image.evaluate((node: HTMLImageElement) => [
        node.naturalWidth,
        node.naturalHeight,
      ]),
    )
    .toEqual([width, height]);
  await expect(image).toHaveAttribute("src", /^blob:/);
}

test("VAL-004 guarda texto e imagem, compartilha tags e transfere referências selecionadas", async ({
  page,
  context,
  browser,
}, testInfo) => {
  const draft = await newDraft(page);
  await page.getByRole("button", { name: "Criar tag" }).click();
  const tagInput = page.getByRole("textbox", { name: "Nome da tag" });
  await tagInput.fill(originalTag);
  await page.getByRole("button", { name: "Criar e associar" }).click();
  const tagButton = page.getByRole("button", {
    name: originalTag,
    exact: true,
  });
  await expect(tagButton).toHaveAttribute("aria-pressed", "true");
  await page
    .getByRole("navigation", { name: "Áreas" })
    .getByRole("link", { name: "Studio" })
    .click();
  await page.getByRole("link", { name: "Library" }).click();
  await expect(page).toHaveURL("/library");

  await addText(page, text, undefined, originalTag);
  const addImage = await openDialog(page, "Adicionar referência");
  await addImage.getByRole("radio", { name: "Imagem" }).check();
  await addImage
    .getByRole("textbox", { name: "Título (opcional)" })
    .fill("Guia visual");
  await addImage
    .getByLabel("Imagem do dispositivo")
    .setInputFiles(imageFixture);
  await addImage
    .getByRole("checkbox", { name: originalTag, exact: true })
    .click();
  await addImage.getByRole("button", { name: "Guardar referência" }).click();
  await expect(addImage).toBeHidden();

  const textCard = mural(page).getByRole("article", {
    name: "Texto sem título",
  });
  const imageCard = mural(page).getByRole("article", { name: "Guia visual" });
  await page.reload();
  await expect(textCard).toContainText("Referência de escrita para a oficina.");
  await expect(textCard).toContainText(originalTag);
  await expectImage(imageCard, 160, 100);
  await expect(imageCard).toContainText(originalTag);

  const studioTab = await context.newPage();
  await studioTab.goto(draft);
  await studioTab
    .getByRole("button", { name: originalTag, exact: true })
    .dblclick();
  const rename = studioTab.getByRole("textbox", { name: "Nome da tag" });
  await expect(rename).toHaveValue(originalTag);
  await rename.fill(renamedTag);
  await rename.press("Enter");
  await expect(imageCard).toContainText(renamedTag);
  await expect(textCard).toContainText(renamedTag);
  await studioTab.close();

  await addText(
    page,
    "Esta referência fica só no acervo de origem.\n\nLembretes para a próxima reunião.\n\nLevar o esboço e conferir o material.",
    "Não exportar",
  );
  const cards = mural(page).getByRole("article");
  await expect(cards).toHaveCount(3);
  const desktopBoxes = await Promise.all(
    (await cards.all()).map((card) => card.boundingBox()),
  );
  expect(new Set(desktopBoxes.map((box) => box?.x)).size).toBe(3);
  expect(
    new Set(desktopBoxes.map((box) => Math.round(box?.width ?? 0))).size,
  ).toBe(1);
  expect(new Set(desktopBoxes.map((box) => box?.height)).size).toBeGreaterThan(
    1,
  );
  await capture(page, mural(page), testInfo, "library-mural-desktop");
  await expect(mural(page)).toHaveScreenshot("library-mural-desktop.png", {
    maxDiffPixelRatio: 0.002,
  });
  await testInfo.attach("library-comparacao-visual", {
    body: "Referência desktop conferida. Tolerância de até 0,2% de pixels diferentes.",
    contentType: "text/plain",
  });

  await page.setViewportSize({ width: 320, height: 900 });
  const exportTrigger = page.getByRole("button", {
    name: "Exportar referências",
    exact: true,
  });
  await exportTrigger.focus();
  await page.keyboard.press("Tab");
  await expect(cards.first()).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(cards.nth(1)).toBeFocused();
  await expect(cards.nth(1)).toHaveCSS("outline-width", "2px");
  const mobileBoxes = await Promise.all(
    (await cards.all()).map((card) => card.boundingBox()),
  );
  expect(new Set(mobileBoxes.map((box) => box?.x)).size).toBe(1);
  expect(
    mobileBoxes.every((box) => box && box.width > 250 && box.width < 320),
  ).toBe(true);
  expect(await page.locator("html").evaluate((node) => node.scrollWidth)).toBe(
    320,
  );
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await capture(page, mural(page), testInfo, "library-mural-estreito");
  await page.setViewportSize(viewport);

  const exportDialog = await openDialog(page, "Exportar referências");
  await exportDialog
    .getByRole("checkbox", { name: "Exportar Texto sem título" })
    .click();
  await exportDialog
    .getByRole("checkbox", { name: "Exportar Guia visual" })
    .click();
  await expect(
    exportDialog.getByRole("checkbox", { name: "Exportar Não exportar" }),
  ).not.toBeChecked();
  await capture(page, exportDialog, testInfo, "library-exportacao-selecao");
  const downloadEvent = page.waitForEvent("download");
  await exportDialog.getByRole("button", { name: "Baixar JSON" }).click();
  const download = await downloadEvent;
  expect(download.suggestedFilename()).toBe("content-deck-library.json");
  const path = await download.path();
  const exportedSource = await readFile(path, "utf8");
  const exported = JSON.parse(exportedSource);
  expect(exported).toMatchObject({
    format: "content-deck.library",
    version: 1,
    references: [
      { id: expect.any(String), kind: "text", text, tags: [renamedTag] },
      {
        id: expect.any(String),
        kind: "image",
        title: "Guia visual",
        mediaType: "image/png",
        data: (await readFile(imageFixture)).toString("base64"),
        tags: [renamedTag],
      },
    ],
  });
  expect(exported.references[0]).not.toHaveProperty("title");
  expect(exported.references[0].id).not.toBe(exported.references[1].id);
  await testInfo.attach("library-arquivo-exportado", {
    path,
    contentType: "application/json",
  });

  const clean = await browser.newContext({
    baseURL: page.url(),
    viewport,
    colorScheme,
    timezoneId,
  });
  try {
    const destination = await clean.newPage();
    await destination.goto("/library");
    await expect(
      destination.getByText("Nenhuma referência guardada."),
    ).toBeVisible();
    const importDialog = await openDialog(destination, "Importar referências");
    await importDialog.getByLabel("Arquivo da Library").setInputFiles(path);
    await importDialog
      .getByRole("checkbox", { name: "Importar Texto sem título" })
      .click();
    await importDialog
      .getByRole("checkbox", { name: "Importar Guia visual" })
      .click();
    await importDialog
      .getByRole("button", { name: "Confirmar importação" })
      .click();
    await expect(importDialog).toBeHidden();
    const importedText = mural(destination).getByRole("article", {
      name: "Texto sem título",
    });
    const importedImage = mural(destination).getByRole("article", {
      name: "Guia visual",
      exact: true,
    });
    await expect(mural(destination).getByRole("article")).toHaveCount(2);
    await expect(importedText).toContainText(renamedTag);
    await expect(importedImage).toContainText(renamedTag);
    await expectImage(importedImage, 160, 100);

    const fixture = JSON.parse(await readFile(conflictFixture, "utf8"));
    fixture.references[0].id = exported.references[0].id;
    fixture.references[1].id = exported.references[1].id;
    const conflictDialog = await openDialog(
      destination,
      "Importar referências",
    );
    await loadLibraryFile(conflictDialog, JSON.stringify(fixture));
    const textConflict = conflictDialog.getByRole("region", {
      name: "Prévia de Versão do arquivo",
    });
    const imageConflict = conflictDialog.getByRole("region", {
      name: "Prévia de Guia visual atualizado",
    });
    await expect(textConflict).toContainText("Versão local");
    await expect(imageConflict).toContainText("Versão do arquivo");
    await capture(
      destination,
      conflictDialog,
      testInfo,
      "library-importacao-conflito",
    );
    await textConflict
      .getByRole("button", { name: "Manter versão local" })
      .press("Enter");
    await imageConflict
      .getByRole("button", { name: "Substituir pela do arquivo" })
      .press("Enter");
    await conflictDialog
      .getByRole("button", { name: "Confirmar importação" })
      .click();
    await expect(conflictDialog).toBeHidden();
    await destination.reload();
    await expect(importedText).toContainText(
      "Referência de escrita para a oficina.",
    );
    await expect(importedImage).toHaveCount(0);
    await expect(mural(destination).getByRole("article")).toHaveCount(2);
    const replaced = mural(destination).getByRole("article", {
      name: "Guia visual atualizado",
    });
    await expect(replaced).toContainText(renamedTag);
    await expectImage(replaced, 92, 132);
    await testInfo.attach("library-verificacao-de-conteudo-e-midia", {
      body: [
        "JSON com dois IDs distintos, fonte textual integral e sem campo título na referência de texto.",
        "PNG de 160 × 100 idêntico byte a byte ao arquivo original, reimportado em contexto limpo.",
        "Após novo conflito, texto local preservado e PNG substituído por imagem de 92 × 132 após recarga.",
      ].join("\n"),
      contentType: "text/plain",
    });
  } finally {
    await clean.close();
  }
});

test("imagens inválidas ficam fora do acervo e entradas independentes continuam selecionáveis", async ({
  page,
}) => {
  await page.goto("/library");
  const add = await openDialog(page, "Adicionar referência");
  await add.getByRole("radio", { name: "Imagem" }).check();
  await add.getByLabel("Imagem do dispositivo").setInputFiles({
    name: "falsa.png",
    mimeType: "image/png",
    buffer: Buffer.from("arquivo renomeado"),
  });
  await add.getByRole("button", { name: "Guardar referência" }).click();
  await expect(add.getByRole("alert")).toContainText(
    "PNG, JPEG ou WebP válida",
  );
  await add.getByRole("button", { name: "Fechar" }).click();
  await expect(page.getByText("Nenhuma referência guardada.")).toBeVisible();

  const dialog = await openDialog(page, "Importar referências");
  await loadLibraryFile(
    dialog,
    envelope([
      {
        kind: "image",
        id: "truncada",
        title: "Imagem truncada",
        mediaType: "image/png",
        data: "iVBORw0KGgo=",
      },
      {
        kind: "image",
        id: "tipo",
        title: "Tipo incorreto",
        mediaType: "image/jpeg",
        data: (await readFile(imageFixture)).toString("base64"),
      },
      {
        kind: "text",
        id: "nota",
        title: "Nota aproveitável",
        text: "Somente esta entrada será gravada.",
      },
    ]),
  );
  await expect(
    dialog.getByText("data: Não foi possível decodificar a imagem."),
  ).toBeVisible();
  await expect(
    dialog.getByText("data: O tipo de mídia não corresponde à imagem."),
  ).toBeVisible();
  await expect(dialog.getByRole("checkbox")).toHaveCount(1);
  await dialog
    .getByRole("checkbox", { name: "Importar Nota aproveitável" })
    .click();
  await dialog.getByRole("button", { name: "Confirmar importação" }).click();
  await expect(dialog).toBeHidden();
  await page.reload();
  await expect(mural(page).getByRole("article")).toHaveCount(1);
  await expect(
    mural(page).getByRole("article", { name: "Nota aproveitável" }),
  ).toBeVisible();
  await expect(page.getByRole("img")).toHaveCount(0);
});

test("uma mudança em outra aba invalida a substituição obsoleta sem aplicar o resto do lote", async ({
  page,
  context,
}) => {
  const initial = {
    id: "local",
    kind: "text",
    title: "Versão inicial",
    text: "Primeira revisão.",
  };
  await page.goto("/library");
  const initialImport = await openDialog(page, "Importar referências");
  await loadLibraryFile(initialImport, envelope([initial]));
  await initialImport
    .getByRole("checkbox", { name: "Importar Versão inicial" })
    .click();
  await initialImport
    .getByRole("button", { name: "Confirmar importação" })
    .click();
  await expect(initialImport).toBeHidden();

  const preview = await openDialog(page, "Importar referências");
  await loadLibraryFile(
    preview,
    envelope([
      { ...initial, title: "Substituição preparada" },
      {
        id: "pendente",
        kind: "text",
        title: "Entrada independente",
        text: "Ainda não gravada.",
      },
    ]),
  );
  const wanted = preview.getByRole("region", {
    name: "Prévia de Substituição preparada",
  });
  const replace = wanted.getByRole("button", {
    name: "Substituir pela do arquivo",
  });
  const independent = preview.getByRole("checkbox", {
    name: "Importar Entrada independente",
  });
  const confirm = preview.getByRole("button", { name: "Confirmar importação" });
  await replace.click();
  await independent.click();
  await expect(confirm).toBeEnabled();

  const other = await context.newPage();
  await other.goto("/library");
  const competing = await openDialog(other, "Importar referências");
  await loadLibraryFile(
    competing,
    envelope([{ ...initial, title: "Confirmada em outra aba" }]),
  );
  await competing
    .getByRole("button", { name: "Substituir pela do arquivo" })
    .click();
  await competing.getByRole("button", { name: "Confirmar importação" }).click();
  await expect(competing).toBeHidden();
  await expect(mural(other).getByRole("article")).toHaveCount(1);
  await expect(
    mural(other).getByRole("article", { name: "Confirmada em outra aba" }),
  ).toBeVisible();

  await expect(wanted).toContainText("Confirmada em outra aba");
  await expect(wanted.getByRole("status")).toHaveText(
    "A referência local mudou. Escolha novamente.",
  );
  await expect(replace).toHaveAttribute("aria-pressed", "false");
  await expect(independent).toBeChecked();
  await expect(confirm).toBeDisabled();
  await wanted.getByRole("button", { name: "Manter versão local" }).click();
  await confirm.click();
  await expect(preview).toBeHidden();
  await expect(mural(page).getByRole("article")).toHaveCount(2);
  await expect(
    mural(page).getByRole("article", { name: "Confirmada em outra aba" }),
  ).toBeVisible();
  await expect(
    mural(page).getByRole("article", { name: "Entrada independente" }),
  ).toBeVisible();
});
