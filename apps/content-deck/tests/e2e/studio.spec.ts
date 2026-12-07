import { expect, test } from '@playwright/test'

test('creates separate pieces, resumes saved content, and preserves an in-session draft across navigation', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await expect(page.getByText('Nenhuma peça salva ainda.')).toBeVisible()
  await page.getByRole('button', { name: 'Nova peça' }).click()
  await page.getByLabel('Título').fill('Primeira')
  await page.getByLabel('Conteúdo').fill('Texto inicial')
  await page.getByRole('button', { name: 'Salvar peça' }).click()
  await expect(page.getByRole('status')).toHaveText('Peça salva neste navegador.')
  await page.getByLabel('Conteúdo').fill('Texto atualizado')
  await page.getByRole('button', { name: 'Salvar peça' }).click()
  await expect(page.getByRole('status')).toHaveText('Peça salva neste navegador.')
  await page.getByRole('button', { name: 'Nova peça' }).click()
  await page.getByLabel('Título').fill('Segunda')
  await page.getByLabel('Conteúdo').fill('Outro texto')
  await page.getByRole('button', { name: 'Salvar peça' }).click()
  await expect(page.getByRole('status')).toHaveText('Peça salva neste navegador.')
  await page.reload()
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await page.getByRole('button', { name: 'Primeira', exact: true }).click()
  await expect(page.getByLabel('Conteúdo')).toHaveValue('Texto atualizado')
  await page.getByRole('button', { name: 'Segunda', exact: true }).click()
  await expect(page.getByLabel('Conteúdo')).toHaveValue('Outro texto')
  await expect(page.getByText('Nenhuma origem associada.')).toBeVisible()
  await page.getByLabel('Conteúdo').fill('Rascunho em sessão')
  await page.getByRole('button', { name: 'Configurações', exact: true }).click()
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await expect(page.getByLabel('Conteúdo')).toHaveValue('Rascunho em sessão')
  page.once('dialog', dialog => dialog.dismiss())
  await page.getByRole('button', { name: 'Primeira', exact: true }).click()
  await expect(page.getByLabel('Conteúdo')).toHaveValue('Rascunho em sessão')
  page.once('dialog', dialog => dialog.accept())
  const firstPiece = page.getByRole('button', { name: 'Primeira', exact: true })
  await firstPiece.click()
  await expect(firstPiece).toHaveAttribute('aria-current', 'true')
  await expect(page.getByLabel('Conteúdo')).toHaveValue('Texto atualizado')
})

test('save failure retains draft and persisted version, then allows retry', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await page.getByRole('button', { name: 'Nova peça' }).click()
  await page.getByLabel('Título').fill('Falha')
  await page.getByLabel('Conteúdo').fill('Salvo')
  await page.getByRole('button', { name: 'Salvar peça' }).click()
  await expect(page.getByRole('status')).toHaveText('Peça salva neste navegador.')
  await page.evaluate(() => {
    const original = IDBDatabase.prototype.transaction
    ;(window as any).studioTransaction = original
    IDBDatabase.prototype.transaction = function (stores, mode, options) {
      if (mode === 'readwrite') throw new Error('blocked')
      return original.call(this, stores, mode, options)
    }
  })
  await page.getByLabel('Conteúdo').fill('Em sessão')
  await page.getByRole('button', { name: 'Salvar peça' }).click()
  await expect(page.getByRole('alert')).toContainText('Não foi possível salvar')
  await expect(page.getByLabel('Conteúdo')).toHaveValue('Em sessão')
  await expect(page.getByRole('status')).toHaveText('Alterações não salvas.')
  await page.evaluate(() => { IDBDatabase.prototype.transaction = (window as any).studioTransaction })
  await page.getByRole('button', { name: 'Salvar peça' }).click()
  await expect(page.getByRole('status')).toHaveText('Peça salva neste navegador.')
  await page.reload()
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await page.getByRole('button', { name: 'Falha', exact: true }).click()
  await expect(page.getByLabel('Conteúdo')).toHaveValue('Em sessão')
})

test('conflicting edits in another tab preserve the draft and do not overwrite newer content', async ({ page, context }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await page.getByRole('button', { name: 'Nova peça' }).click()
  await page.getByLabel('Título').fill('Compartilhada')
  await page.getByLabel('Conteúdo').fill('Original')
  await page.getByRole('button', { name: 'Salvar peça' }).click()
  await expect(page.getByRole('status')).toHaveText('Peça salva neste navegador.')
  const second = await context.newPage()
  await second.goto('/')
  await second.getByRole('button', { name: 'Studio', exact: true }).click()
  await second.getByRole('button', { name: 'Compartilhada', exact: true }).click()
  await page.getByLabel('Conteúdo').fill('Primeira aba')
  await page.getByRole('button', { name: 'Salvar peça' }).click()
  await expect(page.getByRole('status')).toHaveText('Peça salva neste navegador.')
  await second.getByLabel('Conteúdo').fill('Segunda aba')
  await second.getByRole('button', { name: 'Salvar peça' }).click()
  await expect(second.getByRole('alert')).toContainText('alterada em outra aba')
  await expect(second.getByLabel('Conteúdo')).toHaveValue('Segunda aba')
  await second.getByRole('button', { name: 'Atualizar lista' }).click()
  await expect(second.getByRole('button', { name: 'Atualizar lista' })).toBeEnabled()
  await expect(second.getByLabel('Conteúdo')).toHaveValue('Segunda aba')
  second.once('dialog', dialog => dialog.accept())
  await second.getByRole('button', { name: 'Compartilhada', exact: true }).click()
  await expect(second.getByLabel('Conteúdo')).toHaveValue('Primeira aba')
  await expect(second.getByRole('alert')).toBeHidden()
  await page.reload()
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await page.getByRole('button', { name: 'Compartilhada', exact: true }).click()
  await expect(page.getByLabel('Conteúdo')).toHaveValue('Primeira aba')
})

test('studio works by keyboard on a narrow screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  const studio = page.getByRole('button', { name: 'Studio', exact: true })
  await expect(studio).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  await page.keyboard.press('Tab')
  const create = page.getByRole('button', { name: 'Nova peça' })
  await expect(create).toBeFocused()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  const title = page.getByLabel('Título')
  const longTitle = 'TítuloLongo'.repeat(18)
  await expect(title).toBeFocused()
  await page.keyboard.insertText(longTitle)
  await page.keyboard.press('Tab')
  await expect(page.getByLabel('Conteúdo')).toBeFocused()
  await page.keyboard.insertText('Conteúdo escrito por teclado')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'Salvar peça' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('status')).toHaveText('Peça salva neste navegador.')
  await expect(page.getByRole('button', { name: longTitle, exact: true })).toHaveAttribute('aria-current', 'true')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

test('invalid stored records are reported and never silently replaced', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await expect(page.getByText('Nenhuma peça salva ainda.')).toBeVisible()
  await page.evaluate(async () => {
    const open = indexedDB.open('content-deck.studio.v1', 1)
    const db = await new Promise<IDBDatabase>((resolve, reject) => { open.onsuccess = () => resolve(open.result); open.onerror = () => reject(open.error) })
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('artifacts', 'readwrite')
      tx.objectStore('artifacts').put({ id: 'invalid', content: 42 })
      tx.oncomplete = () => resolve()
      tx.onabort = tx.onerror = () => reject(tx.error)
    })
    db.close()
  })
  await page.getByRole('button', { name: 'Atualizar lista' }).click()
  await expect(page.getByRole('alert')).toContainText('Não foi possível ler as peças')
  await expect(page.getByRole('button', { name: 'Nova peça' })).toBeDisabled()
  const stored = await page.evaluate(async () => {
    const open = indexedDB.open('content-deck.studio.v1', 1)
    const db = await new Promise<IDBDatabase>(resolve => { open.onsuccess = () => resolve(open.result) })
    const value = await new Promise<unknown>(resolve => { const get = db.transaction('artifacts').objectStore('artifacts').get('invalid'); get.onsuccess = () => resolve(get.result) })
    db.close()
    return value
  })
  expect(stored).toEqual({ id: 'invalid', content: 42 })
})

test('transient read failure blocks saving until a successful retry', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await page.getByRole('button', { name: 'Nova peça' }).click()
  await page.getByLabel('Conteúdo').fill('Texto preservado')
  await page.evaluate(() => {
    const factory = indexedDB as any
    factory.originalStudioOpen = factory.open
    factory.open = () => { throw new Error('read blocked') }
  })
  await page.getByRole('button', { name: 'Atualizar lista' }).click()
  await expect(page.getByRole('alert')).toContainText('Não foi possível ler as peças')
  await expect(page.getByRole('button', { name: 'Salvar peça' })).toBeDisabled()
  await expect(page.getByLabel('Conteúdo')).toHaveValue('Texto preservado')
  await page.evaluate(() => { const factory = indexedDB as any; factory.open = factory.originalStudioOpen })
  await page.getByRole('button', { name: 'Tentar leitura novamente' }).click()
  await expect(page.getByRole('button', { name: 'Salvar peça' })).toBeEnabled()
  await page.getByRole('button', { name: 'Salvar peça' }).click()
  await expect(page.getByRole('status')).toHaveText('Peça salva neste navegador.')
})

test('reload after failed save restores the last committed content', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await page.getByRole('button', { name: 'Nova peça' }).click()
  await page.getByLabel('Título').fill('Recuperação')
  await page.getByLabel('Conteúdo').fill('Confirmado')
  await page.getByRole('button', { name: 'Salvar peça' }).click()
  await expect(page.getByRole('status')).toHaveText('Peça salva neste navegador.')
  await page.evaluate(() => {
    const original = IDBDatabase.prototype.transaction
    IDBDatabase.prototype.transaction = function (stores, mode, options) {
      if (mode === 'readwrite') throw new Error('blocked')
      return original.call(this, stores, mode, options)
    }
  })
  await page.getByLabel('Conteúdo').fill('Não confirmado')
  await page.getByRole('button', { name: 'Salvar peça' }).click()
  await expect(page.getByRole('alert')).toContainText('Não foi possível salvar')
  await page.reload()
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await page.getByRole('button', { name: 'Recuperação', exact: true }).click()
  await expect(page.getByLabel('Conteúdo')).toHaveValue('Confirmado')
})

test('editing while a save is pending remains unsaved after the submitted version commits', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await page.getByRole('button', { name: 'Nova peça' }).click()
  await page.getByLabel('Título').fill('Pendente')
  await page.getByLabel('Conteúdo').fill('Versão enviada')
  await page.evaluate(() => {
    const factory = indexedDB as any
    const original = factory.open.bind(factory)
    factory.originalStudioOpen = factory.open
    factory.open = (...args: any[]) => {
      const request = original(...args)
      Object.defineProperty(request, 'onsuccess', { configurable: true, set(handler) {
        request.addEventListener('success', (event: Event) => { (window as any).releaseStudioOpen = () => handler.call(request, event) }, { once: true })
      } })
      return request
    }
  })
  await page.getByRole('button', { name: 'Salvar peça' }).click()
  await expect(page.getByRole('status')).toHaveText('Gravação em andamento.')
  await expect(page.getByRole('button', { name: 'Salvando…' })).toBeDisabled()
  await page.getByLabel('Conteúdo').fill('Editado durante gravação')
  await page.waitForFunction(() => typeof (window as any).releaseStudioOpen === 'function')
  await page.evaluate(() => { const factory = indexedDB as any; factory.open = factory.originalStudioOpen; (window as any).releaseStudioOpen() })
  await expect(page.getByRole('status')).toHaveText('Alterações não salvas.')
  await expect(page.getByLabel('Conteúdo')).toHaveValue('Editado durante gravação')
  await page.reload()
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await page.getByRole('button', { name: 'Pendente', exact: true }).click()
  await expect(page.getByLabel('Conteúdo')).toHaveValue('Versão enviada')
})

test('saving remains disabled while a refresh is in progress', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await page.getByRole('button', { name: 'Nova peça' }).click()
  await page.getByLabel('Conteúdo').fill('Rascunho')
  await page.evaluate(() => {
    const factory = indexedDB as any
    const original = factory.open.bind(factory)
    factory.originalStudioOpen = factory.open
    factory.open = (...args: any[]) => {
      const request = original(...args)
      Object.defineProperty(request, 'onsuccess', { configurable: true, set(handler) {
        request.addEventListener('success', (event: Event) => { (window as any).releaseStudioOpen = () => handler.call(request, event) }, { once: true })
      } })
      return request
    }
  })
  await page.getByRole('button', { name: 'Atualizar lista' }).click()
  await expect(page.getByRole('button', { name: 'Salvar peça' })).toBeDisabled()
  await page.waitForFunction(() => typeof (window as any).releaseStudioOpen === 'function')
  await page.evaluate(() => { const factory = indexedDB as any; factory.open = factory.originalStudioOpen; (window as any).releaseStudioOpen() })
  await expect(page.getByRole('button', { name: 'Salvar peça' })).toBeEnabled()
})

test('maximum revision does not overflow or change the stored piece', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await expect(page.getByText('Nenhuma peça salva ainda.')).toBeVisible()
  await page.evaluate(async () => {
    const open = indexedDB.open('content-deck.studio.v1', 1)
    const db = await new Promise<IDBDatabase>(resolve => { open.onsuccess = () => resolve(open.result) })
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('artifacts', 'readwrite')
      tx.objectStore('artifacts').put({ id: 'maximum', title: 'Limite', content: 'Conteúdo salvo', revision: Number.MAX_SAFE_INTEGER })
      tx.oncomplete = () => resolve()
      tx.onabort = tx.onerror = () => reject(tx.error)
    })
    db.close()
  })
  await page.getByRole('button', { name: 'Atualizar lista' }).click()
  await page.getByRole('button', { name: 'Limite', exact: true }).click()
  await page.getByLabel('Conteúdo').fill('Nova edição')
  await page.getByRole('button', { name: 'Salvar peça' }).click()
  await expect(page.getByRole('alert')).toContainText('limite de gravações')
  await expect(page.getByLabel('Conteúdo')).toHaveValue('Nova edição')
  await page.reload()
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await page.getByRole('button', { name: 'Limite', exact: true }).click()
  await expect(page.getByLabel('Conteúdo')).toHaveValue('Conteúdo salvo')
})

test('read retries are serialized while a retry is pending', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Studio', exact: true }).click()
  await expect(page.getByText('Nenhuma peça salva ainda.')).toBeVisible()
  await page.evaluate(() => {
    const factory = indexedDB as any
    factory.originalStudioOpen = factory.open
    factory.open = () => { throw new Error('read blocked') }
  })
  await page.getByRole('button', { name: 'Atualizar lista' }).click()
  const retry = page.getByRole('button', { name: 'Tentar leitura novamente' })
  await expect(retry).toBeEnabled()
  await page.evaluate(() => {
    const factory = indexedDB as any
    const original = factory.originalStudioOpen.bind(factory)
    ;(window as any).studioReadAttempts = 0
    factory.open = (...args: any[]) => {
      ;(window as any).studioReadAttempts++
      const request = original(...args)
      Object.defineProperty(request, 'onsuccess', { configurable: true, set(handler) {
        request.addEventListener('success', (event: Event) => { (window as any).releaseStudioOpen = () => handler.call(request, event) }, { once: true })
      } })
      return request
    }
  })
  await retry.click()
  await expect(retry).toBeDisabled()
  await page.waitForFunction(() => typeof (window as any).releaseStudioOpen === 'function')
  expect(await page.evaluate(() => (window as any).studioReadAttempts)).toBe(1)
  await page.evaluate(() => { const factory = indexedDB as any; factory.open = factory.originalStudioOpen; (window as any).releaseStudioOpen() })
  await expect(page.getByText('Nenhuma peça salva ainda.')).toBeVisible()
  await expect(retry).not.toBeVisible()
})
