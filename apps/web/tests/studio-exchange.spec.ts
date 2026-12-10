import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import {
  expect,
  test,
  type Locator,
  type Page,
  type TestInfo,
} from "@playwright/test";

const fixedTime = new Date("2026-12-09T15:00:00Z");
const viewport = { width: 1280, height: 900 };
const timezoneId = "America/Bahia";
const fixture = fileURLToPath(
  new URL("./fixtures/studio-exchange.jsonc", import.meta.url),
);

test.use({ timezoneId, colorScheme: "light", viewport });

function upload(dialog: Locator) {
  return dialog.getByLabel("Arquivo do Studio");
}

async function openImport(page: Page) {
  await page
    .getByRole("button", { name: "Importar conteúdos", exact: true })
    .click();
  const dialog = page.getByRole("dialog", { name: "Importar conteúdos" });
  await expect(dialog).toBeVisible();
  return dialog;
}

async function loadText(dialog: Locator, text: string) {
  await upload(dialog).setInputFiles({
    name: "amostra.jsonc",
    mimeType: "application/json",
    buffer: Buffer.from(text),
  });
}

function envelope(items: unknown[]): string {
  return JSON.stringify({ format: "content-deck.studio", version: 1, items });
}

async function importNew(page: Page, text: string, labels: string[]) {
  const dialog = await openImport(page);
  await loadText(dialog, text);
  for (const label of labels) {
    await dialog.getByRole("checkbox", { name: new RegExp(label) }).click();
  }
  await dialog.getByRole("button", { name: "Confirmar importação" }).click();
  await expect(dialog).toBeHidden();
}

async function capture(
  page: Page,
  locator: Locator,
  testInfo: TestInfo,
  name: string,
) {
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await testInfo.attach(name, {
    body: await locator.screenshot({ animations: "disabled" }),
    contentType: "image/png",
  });
}

async function expectMissing(page: Page, id: string) {
  await page.goto(`/studio/${id}`);
  await expect(
    page.getByRole("heading", { name: "Conteúdo indisponível" }),
  ).toBeVisible();
}

const supportingReviews = Array.from({ length: 6 }, (_, index) => ({
  id: `revisao-apoio-${index + 1}`,
  status: "review",
  title: `Revisão de apoio ${index + 1}`,
  reviewDate: `2026-12-0${index + 1}`,
}));

const localEssay = {
  id: "ensaio-local",
  status: "done",
  title: "Ensaio local",
  description: "Notas guardadas antes da importação.",
  body: "Versão local.",
  publicationDate: "2026-12-08",
};

test("VAL-003 reabre o conflito, importa a seleção e transfere JSON a um contexto limpo", async ({
  page,
  context,
  browser,
}, testInfo) => {
  await page.clock.setFixedTime(fixedTime);
  await page.goto("/");
  await importNew(page, envelope([localEssay, ...supportingReviews]), [
    localEssay.title,
    ...supportingReviews.map(({ title }) => title),
  ]);
  const preview = await openImport(page);
  await upload(preview).setInputFiles(fixture);
  const conflict = preview.getByRole("article", { name: "Ensaio recebido" });
  await expect(
    conflict.getByText("Ensaio local", { exact: true }),
  ).toBeVisible();
  await expect(
    conflict.getByText("Notas guardadas antes da importação."),
  ).toBeVisible();
  await expect(
    conflict.getByText("Plano do agente para a próxima sessão."),
  ).toBeVisible();
  await expect(
    preview.getByRole("checkbox", { name: /Artigo recebido/ }),
  ).not.toBeChecked();
  await expect(
    preview.getByRole("checkbox", { name: /Fora da seleção/ }),
  ).not.toBeChecked();
  await capture(page, preview, testInfo, "studio-importacao-previa");

  const replace = conflict.getByRole("button", {
    name: "Substituir pela do arquivo",
  });
  await expect(replace).toBeDisabled();
  await expect(conflict.getByText("Concluído")).toBeVisible();
  await expect(conflict.getByText(/Reabra o conteúdo/)).toBeVisible();
  const link = conflict.getByRole("link", {
    name: "Abrir versão local em outra aba",
  });
  await link.focus();
  await expect(link).toBeFocused();
  await capture(page, conflict, testInfo, "studio-conflito-bloqueado");
  await expect(conflict).toHaveScreenshot("studio-conflito-bloqueado.png", {
    animations: "disabled",
    maxDiffPixelRatio: 0.002,
  });
  await testInfo.attach("studio-comparacao-conflito", {
    body: "A região do conflito corresponde à referência visual (tolerância de 0,2%).",
    contentType: "text/plain",
  });

  await upload(preview).focus();
  await page.keyboard.press("Tab");
  await expect(link).toBeFocused();
  const [local] = await Promise.all([
    context.waitForEvent("page"),
    link.press("Enter"),
  ]);
  await local.clock.setFixedTime(fixedTime);
  await expect(local).toHaveURL(/\/studio\/ensaio-local$/);
  const title = local.getByRole("textbox", { name: "Título" });
  await expect(title).toHaveValue("Ensaio local");
  await expect(title).not.toBeEditable();
  await expectMissing(local, "artigo-novo");
  await local.goto("/studio/ensaio-local");
  await local.getByRole("button", { name: "Reabrir para Revisão" }).click();
  await local.getByRole("button", { name: /\b9 de dezembro de 2026/i }).click();
  await expect(title).toBeEditable();
  await expect(replace).toBeEnabled();
  await expect(conflict.getByText("Revisão", { exact: true })).toBeVisible();
  await replace.press("Space");
  await expect(replace).toHaveAttribute("aria-pressed", "true");
  await preview.getByRole("checkbox", { name: /Artigo recebido/ }).click();
  await capture(page, conflict, testInfo, "studio-conflito-reaberto");
  await preview.getByRole("button", { name: "Confirmar importação" }).click();
  await expect(preview).toBeHidden();
  await expect(page.getByText("2 conteúdos importados.")).toBeVisible();
  await expect(title).toHaveValue("Ensaio recebido");
  await expect(local.getByText("Inclusão", { exact: true })).toBeHidden();
  await expect(local.getByText("Edição", { exact: true })).toBeHidden();
  await expectMissing(local, "fora-da-selecao");

  const reviews = page.getByRole("region", { name: "Revisão", exact: true });
  await expect(reviews.getByRole("link")).toHaveCount(5);
  await expect(
    reviews.getByRole("link", { name: "Revisão de apoio 6" }),
  ).toHaveCount(0);
  await page
    .getByRole("button", { name: "Exportar conteúdos", exact: true })
    .click();
  const exportDialog = page.getByRole("dialog", { name: "Exportar conteúdos" });
  const selection = [
    "Revisão de apoio 6",
    "Artigo recebido",
    "Ensaio recebido",
  ];
  for (const name of selection) {
    await exportDialog
      .getByRole("checkbox", { name: new RegExp(name) })
      .click();
  }
  await capture(page, exportDialog, testInfo, "studio-exportacao-selecao");
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    exportDialog.getByRole("button", { name: "Baixar JSON" }).click(),
  ]);
  expect(download.suggestedFilename()).toBe("content-deck-studio.json");
  const path = await download.path();
  const exported = JSON.parse(await readFile(path, "utf-8"));
  expect(exported).toEqual({
    format: "content-deck.studio",
    version: 1,
    items: [
      { ...supportingReviews[5], description: "", body: "", tags: [] },
      {
        id: "artigo-novo",
        status: "done",
        title: "Artigo recebido",
        description: "Artigo com publicação futura.",
        body: "**Texto preservado**",
        tags: ["Escrita", "Publicação"],
        createdAt: "2026-12-05T18:00:00-03:00",
        updatedAt: "2026-12-08T23:15:00Z",
        publicationDate: "2026-12-20",
      },
      {
        id: "ensaio-local",
        status: "draft",
        title: "Ensaio recebido",
        description: "Plano do agente para a próxima sessão.",
        body: "## Ideia\n\nPreservar os marcadores.",
        tags: ["Escrita"],
      },
    ],
  });
  await testInfo.attach("studio-arquivo-exportado", {
    path,
    contentType: "application/json",
  });

  const clean = await browser.newContext({
    baseURL: page.url(),
    timezoneId,
    viewport,
  });
  try {
    const target = await clean.newPage();
    await target.clock.setFixedTime(fixedTime);
    await target.goto("/");
    const targetPreview = await openImport(target);
    await upload(targetPreview).setInputFiles({
      name: download.suggestedFilename(),
      mimeType: "application/json",
      buffer: await readFile(path),
    });
    await expect(targetPreview.getByRole("checkbox")).toHaveCount(3);
    for (const name of selection) {
      await targetPreview
        .getByRole("checkbox", { name: new RegExp(name) })
        .click();
    }
    await targetPreview
      .getByRole("button", { name: "Confirmar importação" })
      .click();
    await expect(target.getByText("3 conteúdos importados.")).toBeVisible();
    await target.goto("/studio/artigo-novo");
    await expect(target.getByRole("textbox", { name: "Título" })).toHaveValue(
      "Artigo recebido",
    );
    await expect(
      target.getByRole("textbox", { name: "Título" }),
    ).not.toBeEditable();
    await expect(target.locator("time[datetime='2026-12-20']")).toBeVisible();
    await expect(target.locator("time[datetime='2026-12-05']")).toBeVisible();
    await expect(target.locator("time[datetime='2026-12-08']")).toBeVisible();
    await expect(
      target.getByRole("button", { name: "Publicação", exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
    await target.goto("/studio/ensaio-local");
    const body = target.getByRole("textbox", { name: "Corpo" });
    await expect(body).toContainText("Preservar os marcadores.");
    await body.press("Control+Home");
    await expect(body).toContainText("## Ideia");
    await expect(
      target.getByRole("button", { name: "Escrita", exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
    await expect(target.getByText("Inclusão", { exact: true })).toBeHidden();
    await expect(target.getByText("Edição", { exact: true })).toBeHidden();
    await target.goto("/studio/revisao-apoio-6");
    await expect(target.locator("time[datetime='2026-12-06']")).toBeVisible();
    await expectMissing(target, "revisao-apoio-1");
  } finally {
    await clean.close();
  }
});

test("uma versão confirmada em outra aba invalida só a escolha obsoleta e bloqueia o lote", async ({
  page,
  context,
}) => {
  await page.goto("/");
  const localDraft = {
    id: "em-disputa",
    status: "draft",
    title: "Versão inicial",
  };
  await importNew(page, envelope([localDraft]), [localDraft.title]);

  const preview = await openImport(page);
  await loadText(
    preview,
    envelope([
      { ...localDraft, title: "Arquivo em disputa" },
      {
        id: "aguarda-conflito",
        status: "draft",
        title: "Aguardar este conflito",
        tags: ["Tag pendente"],
      },
    ]),
  );
  const replace = preview.getByRole("button", {
    name: "Substituir pela do arquivo",
  });
  const selectedNew = preview.getByRole("checkbox", {
    name: /Aguardar este conflito/,
  });
  await replace.click();
  await selectedNew.click();

  const other = await context.newPage();
  await other.goto("/studio/em-disputa");
  const title = other.getByRole("textbox", { name: "Título" });
  await title.fill("Edição da outra aba");
  await expect(other.getByRole("status")).toHaveText("Salvo localmente");
  await expect(preview.getByText("Edição da outra aba")).toBeVisible();
  await expect(
    preview.getByText("A versão local mudou depois da sua escolha."),
  ).toBeVisible();
  await expect(replace).toHaveAttribute("aria-pressed", "false");
  await expect(selectedNew).toBeChecked();
  const confirm = preview.getByRole("button", { name: "Confirmar importação" });
  await expect(confirm).toBeDisabled();
  await expectMissing(other, "aguarda-conflito");

  await preview.getByRole("button", { name: "Manter versão local" }).click();
  await expect(confirm).toBeEnabled();
  await confirm.click();
  await expect(preview).toBeHidden();
  await other.goto("/studio/em-disputa");
  await expect(title).toHaveValue("Edição da outra aba");
  await other.goto("/studio/aguarda-conflito");
  await expect(title).toHaveValue("Aguardar este conflito");
});

test("falha de arquivo bloqueia a prévia e erros por entrada permitem selecionar as demais", async ({
  page,
}) => {
  await page.goto("/");
  const preview = await openImport(page);
  const confirm = preview.getByRole("button", { name: "Confirmar importação" });
  await loadText(preview, '{ "format": ');
  await expect(preview.getByRole("alert")).toContainText("JSONC inválido");
  await expect(confirm).toHaveCount(0);
  await loadText(
    preview,
    envelope([
      { id: "repetido", status: "draft", title: "Uma versão" },
      { id: "repetido", status: "draft", title: null },
      { id: "data-ruim", status: "review", reviewDate: "2026-02-29" },
      { id: "independente", status: "draft", title: "Entrada independente" },
    ]),
  );
  await expect(
    preview.getByText("id: repetido aparece mais de uma vez no arquivo."),
  ).toHaveCount(2);
  await expect(
    preview.getByText("reviewDate: valor ausente ou inválido."),
  ).toBeVisible();
  await expect(preview.getByRole("checkbox")).toHaveCount(1);
  await preview.getByRole("checkbox", { name: /Entrada independente/ }).click();
  await confirm.click();
  await expect(preview).toBeHidden();
  await page.goto("/studio/independente");
  await expect(page.getByRole("textbox", { name: "Título" })).toHaveValue(
    "Entrada independente",
  );
  await expectMissing(page, "repetido");
  await expectMissing(page, "data-ruim");
});

test("preserva instantes RFC 3339 na troca e ordena atividade com precisão exata", async ({
  page,
  browser,
}) => {
  await page.clock.setFixedTime(new Date("2017-01-02T12:00:00Z"));
  await page.goto("/");
  const valid = [
    { id: "a", title: "Fração 0001", createdAt: "2016-12-31T20:00:00.0001Z" },
    { id: "b", title: "Fração 0009", createdAt: "2016-12-31T20:00:00.0009Z" },
    {
      id: "prior",
      title: "Antes do intercalar",
      createdAt: "2016-12-25T00:00:00Z",
      updatedAt: "2016-12-31T23:59:59.9999Z",
    },
    {
      id: "leap",
      title: "Intercalar integral",
      createdAt: "2016-12-31T23:59:60Z",
    },
    {
      id: "leap-fraction",
      title: "Intercalar fracionário",
      updatedAt: "2017-01-01T00:59:60.012340+01:00",
    },
    {
      id: "next",
      title: "Depois do intercalar",
      createdAt: "2017-01-01t00:00:00z",
    },
    {
      id: "old-a",
      title: "Empate A",
      createdAt: "2016-12-01t00:00:00.000000000000100-00:00",
    },
    {
      id: "old-b",
      title: "Empate B",
      updatedAt: "2016-12-01T01:00:00.0000000000001+01:00",
    },
    {
      id: "old-c",
      title: "Geral mais recente",
      createdAt: "2016-12-01T00:00:00.0000000000002Z",
    },
    { id: "missing", title: "Sem instantes" },
  ].map((item) => ({ status: "draft", ...item }));
  const invalid = [
    { id: "wrong-leap", createdAt: "2016-12-30T23:59:60Z" },
    { id: "wrong-day", createdAt: "2017-02-29T00:00:00Z" },
    { id: "wrong-offset", updatedAt: "2017-01-01T00:00:00+24:00" },
    { id: "unconfirmed", updatedAt: "2027-06-30T23:59:60Z" },
  ].map((item) => ({ status: "draft", ...item }));

  const dialog = await openImport(page);
  await loadText(dialog, envelope([...valid, ...invalid]));
  await expect(
    dialog.getByText("createdAt: valor ausente ou inválido."),
  ).toHaveCount(2);
  await expect(
    dialog.getByText("updatedAt: valor ausente ou inválido."),
  ).toHaveCount(1);
  await expect(
    dialog.getByText(
      /updatedAt: Segundo intercalar fora da cobertura confirmada/,
    ),
  ).toBeVisible();
  await expect(dialog.getByRole("checkbox")).toHaveCount(valid.length);
  for (const { title } of valid) {
    await dialog.getByRole("checkbox", { name: new RegExp(title) }).click();
  }
  await dialog.getByRole("button", { name: "Confirmar importação" }).click();
  await expect(dialog).toBeHidden();

  const drafts = page.getByRole("region", { name: "Rascunhos", exact: true });
  const general = page.getByRole("region", { name: "Busca", exact: true });
  await expect(drafts.getByRole("link")).toHaveText([
    "Depois do intercalar",
    "Intercalar fracionário",
    "Intercalar integral",
    "Antes do intercalar",
    "Fração 0009",
  ]);
  const leapRow = drafts
    .getByRole("row")
    .filter({ hasText: "Intercalar integral" });
  await expect(leapRow.locator("time")).toHaveAttribute(
    "datetime",
    "2016-12-31",
  );
  await expect(general.getByRole("link")).toHaveText([
    "Geral mais recente",
    "Empate A",
    "Empate B",
    "Sem instantes",
  ]);
  await drafts.getByRole("button", { name: "Próxima" }).click();
  await expect(drafts.getByRole("link")).toHaveText(["Fração 0001"]);

  await page.goto("/studio/leap");
  await expect(
    page.locator("dt:text-is('Inclusão') + dd time"),
  ).toHaveAttribute("datetime", "2016-12-31");
  await page.goto("/");
  await page
    .getByRole("button", { name: "Exportar conteúdos", exact: true })
    .click();
  const exporting = page.getByRole("dialog", { name: "Exportar conteúdos" });
  for (const { title } of valid) {
    await exporting.getByRole("checkbox", { name: new RegExp(title) }).click();
  }
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    exporting.getByRole("button", { name: "Baixar JSON" }).click(),
  ]);
  const output = JSON.parse(await readFile(await download.path(), "utf-8"));
  expect(output.items).toHaveLength(valid.length);
  for (const item of valid) {
    expect(
      output.items.find(({ id }: { id: string }) => id === item.id),
    ).toEqual({
      ...item,
      description: "",
      body: "",
      tags: [],
    });
  }

  const utc = await browser.newContext({
    baseURL: page.url(),
    timezoneId: "UTC",
  });
  try {
    const target = await utc.newPage();
    await target.clock.setFixedTime(new Date("2017-01-07T12:00:00Z"));
    await target.goto("/");
    await importNew(target, JSON.stringify(output), [
      "Intercalar integral",
      "Depois do intercalar",
    ]);
    const recent = target.getByRole("region", {
      name: "Rascunhos",
      exact: true,
    });
    const remainder = target.getByRole("region", {
      name: "Busca",
      exact: true,
    });
    await expect(
      recent.getByRole("link", { name: "Depois do intercalar" }),
    ).toBeVisible();
    await expect(
      remainder.getByRole("link", { name: "Intercalar integral" }),
    ).toBeVisible();
    await expect(recent.locator("time")).toHaveAttribute(
      "datetime",
      "2017-01-01",
    );
    await expect(remainder.locator("time")).toHaveAttribute(
      "datetime",
      "2016-12-31",
    );
    await remainder.getByRole("link", { name: "Intercalar integral" }).click();
    await expect(
      target.locator("dt:text-is('Inclusão') + dd time"),
    ).toHaveAttribute("datetime", "2016-12-31");
  } finally {
    await utc.close();
  }
});
