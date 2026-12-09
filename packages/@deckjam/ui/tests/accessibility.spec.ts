import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import type { Page, TestInfo } from '@playwright/test'
import Color from 'colorjs.io'
import type { Theme } from '../src/lib/theme'

const wcagTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa']

const textPairs = [
  ['foreground', 'background'],
  ['card-foreground', 'card'],
  ['popover-foreground', 'popover'],
  ['muted-foreground', 'background'],
  ['muted-foreground', 'card'],
  ['muted-foreground', 'muted'],
  ['primary', 'background'],
  ['primary', 'card'],
  ['primary-foreground', 'primary'],
  ['primary-foreground', 'primary-hover'],
  ['primary-foreground', 'primary-pressed'],
  ['secondary-foreground', 'secondary'],
  ['accent-foreground', 'accent'],
  ['destructive-foreground', 'destructive'],
  ['error-text', 'error-surface'],
  ['error-text', 'card'],
  ['success-foreground', 'success'],
  ['warning-foreground', 'warning'],
  ['info-foreground', 'info'],
  ['explore-foreground', 'explore'],
  ['discover-foreground', 'discover'],
  ['sidebar-foreground', 'sidebar'],
  ['sidebar-primary-foreground', 'sidebar-primary'],
  ['sidebar-accent-foreground', 'sidebar-accent'],
  ['neutral-pure', 'brand-indigo'],
  ['brand-ink', 'brand-jade'],
  ['brand-ink', 'brand-orange'],
  ['brand-cloud', 'brand-ink'],
] as const

const nonTextPairs = [
  ['input', 'background'],
  ['input', 'card'],
  ['input', 'popover'],
  ['ring', 'background'],
  ['ring', 'card'],
  ['ring', 'popover'],
  ['sidebar-ring', 'sidebar'],
  ['chart-1', 'card'],
  ['chart-2', 'card'],
  ['chart-3', 'card'],
  ['chart-4', 'card'],
  ['chart-5', 'card'],
] as const

const anchors = [
  ['brand-indigo', 'indigo-500', '#2944c8'],
  ['brand-jade', 'jade-500', '#00a785'],
  ['brand-orange', 'orange-500', '#ff6500'],
  ['brand-ink', 'ink-900', '#1c2538'],
  ['brand-cloud', 'warm-100', '#f7f6f2'],
] as const

const families = ['indigo', 'jade', 'orange', 'ink', 'warm']
const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]
const scales = families.map((family) => steps.map((step) => `${family}-${step}`))
const pairs = [
  ...textPairs.map(([foreground, background]) => ({ foreground, background, minimum: 4.5 })),
  ...nonTextPairs.map(([foreground, background]) => ({ foreground, background, minimum: 3 })),
]

async function openThemedPage(page: Page, path: string, theme: Theme) {
  await page.goto(path)
  if (theme === 'dark') {
    await page.getByRole('button', { name: 'Ativar tema escuro' }).click()
  }
  await expect(page.locator('html')).toHaveCSS('color-scheme', theme)
  await page.evaluate(() => document.fonts.ready)
}

async function auditPage(page: Page, testInfo: TestInfo, name: string) {
  const results = await new AxeBuilder({ page }).withTags(wcagTags).analyze()
  await testInfo.attach(`axe-${name}.json`, {
    body: JSON.stringify(results, null, 2),
    contentType: 'application/json',
  })
  const violations = results.violations.map(({ id, nodes }) => ({
    rule: id,
    targets: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
  }))
  expect.soft(violations, name).toEqual([])
}

test.use({ reducedMotion: 'reduce' })

for (const theme of ['light', 'dark'] as const) {
  test.describe(`Tema ${theme === 'light' ? 'claro' : 'escuro'}`, () => {
    test('mantém a paleta e o contraste dos tokens funcionais', async ({ page }, testInfo) => {
      await openThemedPage(page, '/', theme)
      const tokens = [...new Set([...textPairs.flat(), ...nonTextPairs.flat(), ...scales.flat()])]
      const values = await page.evaluate((names) => {
        const style = getComputedStyle(document.documentElement)
        return Object.fromEntries(names.map((name) => [name, style.getPropertyValue(`--${name}`).trim()]))
      }, tokens)
      const colors = new Map(tokens.map((token) => {
        expect(values[token], `--${token} no tema ${theme}`).not.toBe('')
        const color = new Color(values[token])
        expect(color.alpha, `--${token} é uma cor sólida`).toBe(1)
        return [token, color] as const
      }))

      for (const [brand, step, hex] of anchors) {
        expect.soft(values[brand], `--${brand}`).toBe(hex)
        expect.soft(values[step], `--${step}`).toBe(hex)
      }

      for (const scale of scales) {
        for (const [index, token] of scale.slice(1).entries()) {
          const lighter = scale[index]
          expect.soft(colors.get(token)!.luminance, `--${lighter} é mais claro que --${token}`)
            .toBeLessThan(colors.get(lighter)!.luminance)
        }
      }

      const contrast = pairs.map((pair) => ({
        ...pair,
        ratio: colors.get(pair.foreground)!.contrastWCAG21(colors.get(pair.background)!),
      }))
      await testInfo.attach('contraste-dos-tokens.json', {
        body: JSON.stringify(contrast, null, 2),
        contentType: 'application/json',
      })
      for (const { foreground, background, ratio, minimum } of contrast) {
        expect.soft(ratio, `--${foreground} sobre --${background}: ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(minimum)
      }
    })

    test('audita o workspace, a vista por status e o formulário inválido', async ({ page }, testInfo) => {
      await openThemedPage(page, '/', theme)
      await expect(page.getByRole('heading', { name: 'Workspace' })).toBeVisible()
      await auditPage(page, testInfo, 'workspace')

      await page.setViewportSize({ width: 390, height: 844 })
      await page.getByRole('tab', { name: 'Por status' }).click()
      await expect(page.getByRole('region', { name: 'Planejado' })).toBeVisible()
      await auditPage(page, testInfo, 'projetos-por-status')

      await page.getByRole('button', { name: 'Novo projeto' }).click()
      const dialog = page.getByRole('dialog', { name: 'Novo projeto' })
      await dialog.getByRole('button', { name: 'Criar projeto' }).click()
      await expect(dialog.getByText('Informe um nome para continuar.')).toBeVisible()
      await auditPage(page, testInfo, 'novo-projeto-invalido')
    })

    test('audita o catálogo de componentes', async ({ page }, testInfo) => {
      await openThemedPage(page, '/catalogo', theme)
      await expect(page.getByRole('heading', { name: 'Catálogo de componentes' })).toBeVisible()
      await auditPage(page, testInfo, 'catalogo')
    })

    test('audita os controles e resultados do laboratório visual', async ({ page }, testInfo) => {
      await openThemedPage(page, '/laboratorio', theme)
      await expect(page.getByText('Atende ao contraste AA')).toBeVisible()
      await auditPage(page, testInfo, 'laboratorio')
      await page.getByRole('combobox', { name: 'Cor do texto' }).click()
      await page.getByRole('option', { name: 'Canvas (background)' }).click()
      await expect(page.getByText('Contraste insuficiente')).toBeVisible()
      await expect(page.getByRole('listbox')).toHaveCount(0)
      await auditPage(page, testInfo, 'laboratorio-contraste-insuficiente')
    })
  })
}
