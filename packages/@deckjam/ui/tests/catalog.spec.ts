import { readdirSync } from 'node:fs'
import { expect, test } from '@playwright/test'
import { catalogCategories, catalogHref } from '../src/components/catalog/pages/catalog-registry'

test('o playground e o Storybook cobrem o inventário e o catálogo renderiza todas as categorias', async ({ page }) => {
  test.slow()
  const moduleNames = readdirSync(new URL('../src/components/ui/', import.meta.url))
    .filter((name) => name.endsWith('.tsx') && !name.endsWith('.stories.tsx'))
    .map((name) => name.replace(/\.tsx$/, ''))
    .sort()
  const indexed: string[] = catalogCategories
    .filter(({ id }) => id !== 'padroes')
    .flatMap(({ entries }) => entries.map(({ id }) => id))
    .sort()
  // O playground mantém exemplos próprios; os demais componentes são demonstrados
  // diretamente no Storybook, sem incluir a infraestrutura de stories no produto.
  const storyNames = new Set(readdirSync(new URL('../src/components/ui/', import.meta.url))
    .filter((name) => name.endsWith('.stories.tsx'))
    .map((name) => name.replace(/\.stories\.tsx$/, '')))
  expect(indexed.filter((name) => !moduleNames.includes(name))).toEqual([])
  expect(moduleNames.filter((name) => !indexed.includes(name) && !storyNames.has(name))).toEqual([])

  await page.goto('/')
  await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Catálogo' }).click()
  await expect(page).toHaveURL(/\/catalogo$/)
  await expect(page.locator('[data-catalog-entry]')).toHaveCount(catalogCategories.reduce((total, { entries }) => total + entries.length, 0))

  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  for (const category of catalogCategories) {
    await page.goto(catalogHref(category))
    await expect(page.getByRole('heading', { level: 1, name: category.name })).toBeVisible()
    await expect(page.locator('[data-catalog-demo]')).toHaveCount(category.entries.length)
  }
  expect(errors).toEqual([])
})

test('a página individual funciona em tela estreita e preserva o tema entre links', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/catalogo')
  await page.getByRole('button', { name: 'Ativar tema escuro' }).click()
  await page.getByRole('searchbox', { name: 'Buscar componente ou padrão' }).fill('toast')
  await page.getByRole('link', { name: 'Toast', exact: true }).click()
  await expect(page).toHaveURL(/\/catalogo\/feedback\/toast$/)
  await expect(page.locator('html')).toHaveClass('dark')
  await expect(page.getByRole('heading', { level: 1, name: 'Toast' })).toBeVisible()
  await page.getByRole('button', { name: 'Sucesso' }).click()
  await expect(page.getByRole('dialog', { name: 'Entrega publicada' })).toBeVisible()
  await page.getByRole('button', { name: 'Fechar notificação' }).click()
  await expect(page.getByRole('dialog', { name: 'Entrega publicada' })).toBeHidden()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
})
