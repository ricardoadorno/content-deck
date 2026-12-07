import { expect, test } from '@playwright/test'

const key = 'content-deck.preferences.v1'

test('configure, reload, respond to system theme and restore only preferences', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await page.evaluate(() => localStorage.setItem('acervo-sentinel', 'preservado'))
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await page.getByRole('button', { name: 'Nova peça' }).click()
  await page.getByLabel('Título').fill('Peça preservada')
  await page.getByLabel('Conteúdo').fill('Conteúdo salvo antes da restauração')
  await page.getByRole('button', { name: 'Salvar peça' }).click()
  await expect(page.getByRole('status')).toHaveText('Peça salva neste navegador.')
  await page.getByRole('button', { name: 'Configurações' }).click()
  await page.getByLabel('Nome do workspace').fill('  Meu espaço  ')
  await page.getByRole('button', { name: 'Salvar', exact: true }).click()
  await expect(page.getByText('Preferências salvas neste navegador.')).toBeVisible()
  const theme = page.getByLabel('Tema')
  await theme.selectOption('dark')
  await page.getByLabel('Espaçamento').selectOption('compact')
  await expect(page.locator('html')).toHaveClass(/dark/)
  await expect(theme).toHaveCSS('color-scheme', 'dark')
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(theme).toHaveCSS('color-scheme', 'dark')
  await expect(page.locator('html')).toHaveAttribute('data-density', 'compact')
  await page.reload()
  await page.getByRole('button', { name: 'Configurações' }).click()
  await expect(page.getByLabel('Nome do workspace')).toHaveValue('Meu espaço')
  await expect(theme).toHaveValue('dark')
  await expect(theme).toHaveCSS('color-scheme', 'dark')
  await expect(page.getByLabel('Espaçamento')).toHaveValue('compact')
  await page.emulateMedia({ colorScheme: 'dark' })
  await theme.selectOption('light')
  await expect(theme).toHaveCSS('color-scheme', 'light')
  await page.emulateMedia({ colorScheme: 'light' })
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(theme).toHaveCSS('color-scheme', 'light')
  await theme.selectOption('system')
  await expect(theme).toHaveCSS('color-scheme', 'dark')
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(page.locator('html')).not.toHaveClass(/dark/)
  await expect(theme).toHaveCSS('color-scheme', 'light')
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(page.locator('html')).toHaveClass(/dark/)
  await expect(theme).toHaveCSS('color-scheme', 'dark')
  expect(await page.evaluate(k => JSON.parse(localStorage.getItem(k)!).theme, key)).toBe('system')
  await page.getByRole('button', { name: 'Restaurar preferências' }).click()
  await expect(page.getByRole('dialog')).toContainText('Outros dados')
  await page.getByRole('button', { name: 'Cancelar' }).click()
  await expect(page.getByLabel('Nome do workspace')).toHaveValue('Meu espaço')
  await page.getByRole('button', { name: 'Restaurar preferências' }).click()
  await page.getByRole('button', { name: 'Restaurar padrões', exact: true }).click()
  await page.reload()
  await page.getByRole('button', { name: 'Configurações' }).click()
  await expect(page.getByLabel('Nome do workspace')).toHaveValue('Content Deck')
  await expect(page.getByLabel('Tema')).toHaveValue('system')
  await expect(page.getByLabel('Espaçamento')).toHaveValue('comfortable')
  expect(await page.evaluate(() => localStorage.getItem('acervo-sentinel'))).toBe('preservado')
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await page.getByRole('button', { name: 'Peça preservada' }).click()
  await expect(page.getByLabel('Conteúdo')).toHaveValue('Conteúdo salvo antes da restauração')
})

test('write and restore failures preserve durable data and allow retry', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Configurações' }).click()
  await page.getByLabel('Nome do workspace').fill('Persistido')
  await page.getByRole('button', { name: 'Salvar', exact: true }).click()
  await page.getByLabel('Tema').selectOption('light')
  const storedBeforeFailure = await page.evaluate(k => localStorage.getItem(k), key)
  await page.evaluate(() => { const original = Storage.prototype.setItem; (window as any).originalSet = original; Storage.prototype.setItem = function () { throw new Error('blocked') } })
  await page.getByLabel('Tema').selectOption('dark')
  await expect(page.getByRole('alert')).toContainText('apenas nesta sessão')
  await expect(page.getByLabel('Tema')).toHaveCSS('color-scheme', 'dark')
  await expect(page.getByText('Preferências salvas neste navegador.')).toBeHidden()
  expect(await page.evaluate(k => localStorage.getItem(k), key)).toBe(storedBeforeFailure)
  await page.getByRole('button', { name: 'Restaurar preferências' }).click()
  await page.getByRole('button', { name: 'Restaurar padrões', exact: true }).click()
  await expect(page.getByLabel('Nome do workspace')).toHaveValue('Content Deck')
  expect(await page.evaluate(k => localStorage.getItem(k), key)).toBe(storedBeforeFailure)
  await page.evaluate(() => { Storage.prototype.setItem = (window as any).originalSet })
  await page.getByRole('button', { name: 'Tentar salvar novamente' }).click()
  await expect(page.getByText('Preferências salvas neste navegador.')).toBeVisible()
  expect(JSON.parse((await page.evaluate(k => localStorage.getItem(k), key))!).name).toBe('Content Deck')
})

test('invalid stored data stays untouched until read succeeds', async ({ page }) => {
  await page.addInitScript(key => localStorage.setItem(key, '{invalid'), key)
  await page.goto('/')
  await expect(page.getByRole('alert')).toContainText('Não foi possível ler')
  await page.getByRole('button', { name: 'Configurações' }).click()
  await expect(page.getByLabel('Nome do workspace')).toBeDisabled()
  await expect(page.getByLabel('Tema')).toBeDisabled()
  await expect(page.getByLabel('Espaçamento')).toBeDisabled()
  expect(await page.evaluate(k => localStorage.getItem(k), key)).toBe('{invalid')
  await page.evaluate(k => localStorage.setItem(k, JSON.stringify({
    name: 'Recuperado', theme: 'dark', density: 'compact',
  })), key)
  await page.getByRole('button', { name: 'Tentar leitura novamente' }).click()
  await expect(page.getByRole('alert')).toBeHidden()
  const name = page.getByLabel('Nome do workspace')
  await expect(name).toBeEnabled()
  await expect(name).toHaveValue('Recuperado')
  await expect(page.getByLabel('Tema')).toHaveValue('dark')
  await expect(page.getByLabel('Espaçamento')).toHaveValue('compact')
})

test('small screen navigation and keyboard controls', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/')
  const toggle = page.getByRole('button', { name: /navegação/ })
  const navigation = page.getByRole('navigation', { name: 'Áreas disponíveis' })
  await page.keyboard.press('Tab')
  await expect(toggle).toBeFocused()
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await page.keyboard.press('Enter')
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  const panelId = await toggle.getAttribute('aria-controls')
  expect(panelId).toBeTruthy()
  await expect(navigation.locator(`xpath=ancestor::*[@id='${panelId}']`)).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(navigation.getByRole('button', { name: 'Workspace' })).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await page.keyboard.press('Enter')
  await expect(toggle).toBeFocused()
  await expect(navigation).toBeHidden()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  await expect(navigation.getByRole('button', { name: 'Configurações' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(navigation).toBeHidden()
  await expect(page.getByRole('main')).toBeFocused()
  await expect(page.getByRole('heading', { name: 'Configurações' })).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(page.getByLabel('Nome do workspace')).toBeFocused()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

test('settings fit beside expanded navigation and resizing keeps focus reachable', async ({ page }) => {
  await page.setViewportSize({ width: 701, height: 800 })
  await page.goto('/')
  const settings = page.getByRole('button', { name: 'Configurações' })
  await settings.click()
  await expect(settings).toHaveAttribute('aria-current', 'page')
  await expect(settings).toBeFocused()
  const theme = page.getByLabel('Tema')
  await expect(theme).toBeInViewport({ ratio: 1 })
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(701)

  await page.setViewportSize({ width: 700, height: 800 })
  const toggle = page.getByRole('button', { name: 'Abrir navegação' })
  await expect(toggle).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(settings).toBeVisible()
  await expect(theme).toBeInViewport({ ratio: 1 })
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(700)
  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'Workspace', exact: true })).toBeFocused()
})

test('the workspace shortcut closes narrow navigation and moves focus to settings', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Abrir navegação' }).click()
  await page.getByRole('button', { name: 'Personalizar workspace' }).click()
  await expect(page.getByRole('button', { name: 'Abrir navegação' })).toHaveAttribute('aria-expanded', 'false')
  await expect(page.getByRole('main')).toBeFocused()
  await expect(page.getByRole('heading', { name: 'Configurações' })).toBeVisible()
})

test('keyboard dialog cancellation and confirmation return focus to the trigger', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Configurações' }).click()
  const trigger = page.getByRole('button', { name: 'Restaurar preferências' })
  await trigger.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(page.locator(':focus')).toBeVisible()
  await expect(dialog.locator(':focus')).toHaveCount(1)
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(trigger).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(dialog).toBeVisible()
  await page.getByRole('button', { name: 'Restaurar padrões', exact: true }).focus()
  await page.keyboard.press('Enter')
  await expect(dialog).not.toBeVisible()
  await expect(trigger).toBeFocused()
})

test('after a failed save reloading recovers the last persisted value', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Configurações' }).click()
  await page.getByLabel('Nome do workspace').fill('Valor salvo')
  await page.getByRole('button', { name: 'Salvar', exact: true }).click()
  await page.evaluate(() => { Storage.prototype.setItem = function () { throw new Error('blocked') } })
  await page.getByLabel('Nome do workspace').fill('Não salvo')
  await page.getByRole('button', { name: 'Salvar', exact: true }).click()
  await expect(page.getByRole('alert')).toContainText('apenas nesta sessão')
  await page.reload()
  await page.getByRole('button', { name: 'Configurações' }).click()
  await expect(page.getByLabel('Nome do workspace')).toHaveValue('Valor salvo')
})

test('themes and densities keep controls visible and operable on narrow screens with long names', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Abrir navegação' }).click()
  await page.getByRole('button', { name: 'Configurações' }).click()
  await page.getByLabel('Nome do workspace').fill('Workspace'.repeat(30))
  await page.getByRole('button', { name: 'Salvar', exact: true }).click()
  const name = page.getByLabel('Nome do workspace')
  for (const theme of ['light', 'dark']) {
    await page.getByLabel('Tema').selectOption(theme)
    for (const density of ['comfortable', 'compact']) {
      await page.getByLabel('Espaçamento').selectOption(density)
      await expect(name).toBeVisible()
      await name.focus()
      await expect(name).toBeFocused()
      const rendered = await page.evaluate(() => ({
        noOverflow: document.documentElement.scrollWidth <= window.innerWidth,
        bg: getComputedStyle(document.body).backgroundColor,
        fg: getComputedStyle(document.body).color,
      }))
      expect(rendered.noOverflow).toBe(true)
      expect(rendered.bg).not.toBe(rendered.fg)
    }
  }
  await page.getByRole('button', { name: 'Abrir navegação' }).click()
  await page.getByRole('button', { name: 'Workspace', exact: true }).click()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
})

test('primary settings text and controls have readable contrast and visible keyboard focus', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Configurações' }).click()
  for (const theme of ['light', 'dark']) {
    await page.getByLabel('Tema').selectOption(theme)
    for (const density of ['comfortable', 'compact']) {
      await page.getByLabel('Espaçamento').selectOption(density)
      await page.evaluate(() => document.getAnimations().forEach(animation => animation.finish()))
      const results = await page.locator('.settings-page').evaluate(root => {
        const canvas = document.createElement('canvas')
        canvas.width = canvas.height = 1
        const ctx = canvas.getContext('2d')!
        function color(value: string) {
          ctx.clearRect(0, 0, 1, 1)
          ctx.fillStyle = value
          ctx.fillRect(0, 0, 1, 1)
          return Array.from(ctx.getImageData(0, 0, 1, 1).data)
        }
        function luminance(rgb: number[]) {
          const [r, g, b] = rgb.map(x => { const c = x / 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4 })
          return .2126 * r + .7152 * g + .0722 * b
        }
        return Array.from(root.querySelectorAll('h1,h2,p,label,input,select,button')).filter(el => {
          const rect = el.getBoundingClientRect()
          return rect.width && rect.height && !el.hasAttribute('disabled')
        }).map(el => {
          const fg = color(getComputedStyle(el).color)
          let parent: Element | null = el, bg: number[] = [255, 255, 255, 255]
          while (parent) {
            const candidate = color(getComputedStyle(parent).backgroundColor)
            if (candidate[3] === 255) { bg = candidate; break }
            parent = parent.parentElement
          }
          const l1 = luminance(fg), l2 = luminance(bg)
          return { name: el.textContent?.trim().slice(0, 35) || el.getAttribute('id'), fg, bg, ratio: (Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05) }
        })
      })
      expect(results.filter(result => result.ratio < 4.5), `${theme}/${density}: ${JSON.stringify(results)}`).toEqual([])
      await page.keyboard.press('Tab')
      const focus = await page.evaluate(() => {
        const element = document.activeElement!
        const css = getComputedStyle(element)
        return { visible: element.matches(':focus-visible'), outline: css.outlineStyle, width: css.outlineWidth, shadow: css.boxShadow }
      })
      expect(focus.visible).toBe(true)
      expect(focus.outline !== 'none' && focus.width !== '0px' || focus.shadow !== 'none').toBe(true)
    }
  }
})
