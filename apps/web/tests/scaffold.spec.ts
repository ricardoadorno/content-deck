import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("navega pelo build e recarrega a rota técnica", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Content Deck" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Verificação da interface" }).click();
  await expect(page).toHaveURL("/verificacao");
  const heading = page.getByRole("heading", {
    name: "Verificação da interface",
  });
  await expect(heading).toBeVisible();
  await page.reload();
  await expect(heading).toBeVisible();
  await page.getByRole("link", { name: "Voltar ao início" }).click();
  await expect(page).toHaveURL("/");
});

test("aplica estilos oficiais e tema com teclado em tela estreita", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 650 });
  await page.goto("/verificacao");
  const button = page.getByRole("button", { name: "Tema escuro" });
  const link = page.getByRole("link", { name: "Voltar ao início" });
  const heading = page.getByRole("heading", {
    name: "Verificação da interface",
  });
  const background = () =>
    page
      .locator("body")
      .evaluate((body) => getComputedStyle(body).backgroundColor);

  await expect(heading).toHaveCSS("font-family", /Bricolage Grotesque/);
  await expect(page.locator("main")).toHaveCSS("display", "grid");
  expect(
    await page.evaluate(async () => {
      await document.fonts.ready;
      return [...document.fonts].some(
        (font) =>
          font.family.includes("Bricolage Grotesque") &&
          font.status === "loaded",
      );
    }),
  ).toBe(true);
  expect(await page.locator("html").evaluate((html) => html.scrollWidth)).toBe(
    320,
  );

  // Theme changes animate colors in the official stylesheet.
  const finishThemeTransition = () =>
    page.evaluate(async () => {
      await Promise.allSettled(
        document.getAnimations().map((animation) => animation.finished),
      );
    });

  const light = await background();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.keyboard.press("Tab");
  await expect(button).toBeFocused();
  await expect(button).toHaveCSS("box-shadow", /0px 0px 0px 2px/);
  await page.keyboard.press("Space");
  await expect(button).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  await finishThemeTransition();
  expect(await background()).not.toBe(light);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.keyboard.press("Tab");
  await expect(link).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Enter");
  await expect(button).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("html")).not.toHaveCSS("color-scheme", "dark");
  await finishThemeTransition();
  expect(await background()).toBe(light);
});
