import { expect, test, type Page } from '@playwright/test'

const preferenceKey = 'content-deck.preferences.v1'
const database = 'content-deck.studio.v1'
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
const main = (page: Page) => page.getByRole('main')
const title = (page: Page) => page.getByRole('textbox', { name: 'Título', exact: true })
const editor = (page: Page) => page.getByRole('textbox', { name: 'Conteúdo', exact: true })
const allPieces = (page: Page) => page.getByRole('table', { name: 'Todas as peças', exact: true })
const themeToggle = (page: Page) => page.getByRole('banner').getByRole('button', { name: 'Modo escuro', exact: true })

type SavedPiece = { id: string; title: string; content: string }

function readPieces(page: Page) {
  return page.evaluate(name => new Promise<SavedPiece[]>((resolve, reject) => {
    const open = indexedDB.open(name)
    open.onerror = () => reject(open.error)
    open.onsuccess = () => {
      const db = open.result
      const read = db.transaction('artifacts').objectStore('artifacts').getAll()
      read.onsuccess = () => { db.close(); resolve(read.result) }
      read.onerror = () => { db.close(); reject(read.error) }
    }
  }), database)
}

function readTheme(page: Page) {
  return page.evaluate(key => {
    const saved = localStorage.getItem(key)
    return saved && (JSON.parse(saved) as { theme: string }).theme
  }, preferenceKey)
}

async function savePiece(page: Page, name: string, content: string) {
  await button(page, 'Nova peça').click()
  await title(page).fill(name)
  await editor(page).fill(content)
  await expect(page.getByRole('region', { name: 'Área de escrita' }).getByRole('status')).toHaveText('Salvo')
}

test('direct routes and browser history open the persisted piece by its ID', async ({ page, context }) => {
  await page.goto('/settings')
  await expect(main(page).getByRole('heading', { name: 'Configurações', exact: true })).toBeVisible()
  await expect(button(page, 'Configurações')).toHaveAttribute('aria-current', 'page')
  await button(page, 'Workspace').click()
  await expect(page).toHaveURL(/\/$/)
  await expect(main(page).getByRole('heading', { name: 'Um lugar para suas ideias.' })).toBeVisible()
  await button(page, 'Studio').click()
  await expect(page).toHaveURL(/\/studio\/?$/)
  await expect(button(page, 'Studio')).toHaveAttribute('aria-current', 'page')
  await expect(allPieces(page)).toBeVisible()
  await savePiece(page, 'Peça navegável', 'Conteúdo persistido')
  const [saved] = await readPieces(page)
  expect(saved).toMatchObject({ title: 'Peça navegável', content: 'Conteúdo persistido' })
  const detailPath = '/studio/' + encodeURIComponent(saved.id)
  await expect(page).toHaveURL(new URL(detailPath, page.url()).href)

  await page.goBack()
  await expect(page).toHaveURL(/\/studio\/?$/)
  await expect(allPieces(page).getByRole('button', { name: saved.title, exact: true })).toBeVisible()
  await page.goForward()
  await expect(page).toHaveURL(new URL(detailPath, page.url()).href)
  await expect(title(page)).toHaveValue(saved.title)
  await expect(editor(page)).toHaveText(saved.content)
  await page.reload()
  await expect(title(page)).toHaveValue(saved.title)
  await expect(editor(page)).toHaveText(saved.content)

  const direct = await context.newPage()
  await direct.goto(detailPath)
  await expect(button(direct, 'Studio')).toHaveAttribute('aria-current', 'page')
  await expect(title(direct)).toHaveValue(saved.title)
  await expect(editor(direct)).toHaveText(saved.content)
  await button(direct, 'Voltar ao Studio').click()
  await expect(direct).toHaveURL(/\/studio\/?$/)
  await expect(allPieces(direct).getByRole('button', { name: saved.title, exact: true })).toBeVisible()
})

test('a direct Studio URL distinguishes a read failure from a missing piece', async ({ page }) => {
  await page.addInitScript(() => {
    if (location.pathname !== '/studio/inexistente') return
    const open = indexedDB.open
    Object.assign(window, { restoreStoreOpen: () => { indexedDB.open = open } })
    indexedDB.open = () => { throw new DOMException('Injected read failure', 'UnknownError') }
  })
  await page.goto('/studio/inexistente')
  await expect(main(page).getByRole('alert')).toContainText('Não foi possível ler as peças')
  await expect(main(page).getByRole('heading', { name: 'Peça não encontrada', exact: true })).toBeHidden()
  await page.evaluate(() => (window as typeof window & { restoreStoreOpen: () => void }).restoreStoreOpen())
  await button(page, 'Tentar leitura novamente').click()
  await expect(main(page).getByRole('heading', { name: 'Peça não encontrada', exact: true })).toBeVisible()
  await expect(editor(page)).toBeHidden()
  expect(await readPieces(page)).toHaveLength(0)
  await button(page, 'Voltar ao Studio').click()
  await expect(page).toHaveURL(/\/studio\/?$/)
  await expect(allPieces(page)).toBeVisible()
})

test('an unknown route offers a way back to the workspace', async ({ page }) => {
  await page.goto('/rota-inexistente')
  await expect(main(page).getByRole('heading', { name: /página não encontrada/i })).toBeVisible()
  await button(page, 'Voltar ao Workspace').click()
  await expect(page).toHaveURL(/\/$/)
  await expect(main(page).getByRole('heading', { name: 'Um lugar para suas ideias.' })).toBeVisible()
})

test('cancelling Back keeps an unconfirmed draft and changing areas keeps its session', async ({ page }) => {
  await page.goto('/studio')
  await savePiece(page, 'Peça com rascunho', 'Último conteúdo confirmado')
  const [committed] = await readPieces(page)
  const detail = page.url()
  await page.evaluate(() => {
    const transaction = IDBDatabase.prototype.transaction
    IDBDatabase.prototype.transaction = function (stores, mode, options) {
      const names = typeof stores === 'string' ? [stores] : Array.from(stores)
      if (mode === 'readwrite' && names.includes('artifacts')) {
        throw new DOMException('Injected artifact write failure', 'QuotaExceededError')
      }
      return transaction.call(this, stores, mode, options)
    }
  })
  await editor(page).fill('Texto que ainda está na sessão')
  await expect(page.getByRole('alert')).toContainText('Não foi possível salvar')

  const confirmation = page.waitForEvent('dialog')
  const back = page.evaluate(() => history.back())
  const dialog = await confirmation
  expect(dialog.type()).toBe('confirm')
  expect(dialog.message()).toMatch(/descartar|não salva/i)
  await dialog.dismiss()
  await back
  await expect(page).toHaveURL(detail)
  await expect(editor(page)).toHaveText('Texto que ainda está na sessão')
  expect(await readPieces(page)).toEqual([committed])

  await button(page, 'Configurações').click()
  await expect(page).toHaveURL(/\/settings$/)
  await expect(editor(page)).toBeHidden()
  await button(page, 'Studio').click()
  await expect(page).toHaveURL(detail)
  await expect(editor(page)).toHaveText('Texto que ainda está na sessão')
  expect(await readPieces(page)).toEqual([committed])
})

test('the header theme button is reachable by keyboard and persists the opposite of System', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/')
  const toggle = themeToggle(page)
  const root = page.locator('html')
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await expect(root).toHaveClass(/\bdark\b/)
  const bannerBox = await page.getByRole('banner').boundingBox()
  const buttonBox = await toggle.boundingBox()
  expect(bannerBox).not.toBeNull()
  expect(buttonBox).not.toBeNull()
  expect(buttonBox!.x + buttonBox!.width / 2).toBeGreaterThan(bannerBox!.x + bannerBox!.width / 2)
  await page.keyboard.press('Tab')
  await expect(button(page, 'Abrir navegação')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(toggle).toBeFocused()
  await page.keyboard.press('Space')
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await expect(root).not.toHaveClass(/\bdark\b/)
  expect(await readTheme(page)).toBe('light')
  await expect(toggle).toBeFocused()

  await page.goto('/settings')
  const settings = page.getByLabel('Tema', { exact: true })
  await expect(settings).toHaveValue('light')
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await expect(settings).toHaveValue('dark')
  expect(await readTheme(page)).toBe('dark')
  await page.reload()
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await expect(settings).toHaveValue('dark')
  await settings.selectOption('system')
  expect(await readTheme(page)).toBe('system')
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await expect(root).not.toHaveClass(/\bdark\b/)
})

test('theme write failure stays in the session, permits retry and does not overwrite unreadable settings', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await page.evaluate(key => {
    const setItem = Storage.prototype.setItem
    Object.assign(window, { restorePreferenceWrite: () => { Storage.prototype.setItem = setItem } })
    Storage.prototype.setItem = function (name, value) {
      if (name === key) throw new DOMException('Injected preference write failure', 'QuotaExceededError')
      return setItem.call(this, name, value)
    }
  }, preferenceKey)
  const toggle = themeToggle(page)
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('html')).toHaveClass(/\bdark\b/)
  await expect(page.getByRole('alert')).toContainText('apenas nesta sessão')
  expect(await readTheme(page)).toBeNull()
  await page.evaluate(() => (window as typeof window & { restorePreferenceWrite: () => void }).restorePreferenceWrite())
  await button(page, 'Tentar salvar novamente').click()
  await expect(page.getByRole('alert')).toBeHidden()
  expect(await readTheme(page)).toBe('dark')

  await page.evaluate(key => localStorage.setItem(key, '{invalid'), preferenceKey)
  await page.reload()
  await expect(toggle).toBeDisabled()
  await expect(page.getByRole('alert')).toContainText('Não foi possível ler as preferências')
  expect(await page.evaluate(key => localStorage.getItem(key), preferenceKey)).toBe('{invalid')
})
