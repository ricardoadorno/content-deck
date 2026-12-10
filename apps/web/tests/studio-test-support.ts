import { expect, type Page } from "@playwright/test";

export async function newDraft(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Novo rascunho" }).click();
  await expect(page).toHaveURL(/\/studio\/[\w-]+$/);
  await expect(page.getByRole("textbox", { name: "Título" })).toHaveValue("");
  await expect(page.getByRole("textbox", { name: "Descrição" })).toHaveValue(
    "",
  );
  await expect(
    page.getByRole("textbox", { name: "Corpo" }).locator(".cm-placeholder"),
  ).toBeVisible();
  return page.url();
}

export async function simulateQuotaError(page: Page) {
  await page.evaluate(() => {
    const original = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (
      ...args: Parameters<typeof original>
    ) {
      if (this.name === "contents")
        throw new DOMException("Teste", "QuotaExceededError");
      return original.apply(this, args);
    };
    document.addEventListener(
      "restore-local-write",
      () => {
        IDBObjectStore.prototype.put = original;
      },
      { once: true },
    );
  });
}
