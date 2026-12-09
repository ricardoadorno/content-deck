import { expect, test, type Page } from '@playwright/test'

const DB_NAME = 'content-deck.studio.v1'
const originFixture = '/__studio-fixture__'
const legacy = { id: 'legacy', title: 'Peça antiga', content: '  # Literal\n\n*texto*\n- item  \n', revision: 7 }
const exact = (name: string) => ({ name, exact: true })
const button = (page: Page, name: string) => page.getByRole('button', exact(name))
const title = (page: Page) => page.getByRole('textbox', exact('Título'))
const body = (page: Page) => page.getByRole('textbox', exact('Conteúdo'))
const saving = (page: Page) => page.getByRole('region', exact('Área de escrita')).getByRole('status').first()
const region = (page: Page, name: string) => page.getByRole('region', exact(name))
const allPieces = (page: Page) => page.getByRole('table', exact('Todas as peças'))
const piece = (page: Page, name: string) => allPieces(page).getByRole('button', exact(name))

test('schema and values are revision checked and required values block ready without losing drafts', async ({ page }) => {
  await page.goto('/')
  const result = await page.evaluate(async () => {
    const path = '/src/modules/studio/artifacts.ts'
    const studio = await import(/* @vite-ignore */ path)
    const definition = { id: 'schema-test', version: 1, label: 'Schema', fields: [
      { id: 'nota', label: 'Nota', type: 'shortText', required: true },
    ] }
    await studio.saveEditorialSchema(definition, null)
    const draft = { id: 'schema-piece', title: '', content: '', stateId: 'draft', tagIds: [], schemaId: definition.id, schemaValues: {} }
    const first = await studio.saveArtifact(draft, null)
    let blocked = false, conflict = false, incompatible = false
    try { await studio.saveArtifact({ ...draft, stateId: 'ready' }, first.revision) } catch { blocked = true }
    const second = await studio.saveArtifact({ ...draft, schemaValues: { nota: 'ok' } }, first.revision)
    try { await studio.saveArtifact({ ...draft, title: 'conflito' }, first.revision) } catch { conflict = true }
    const ready = await studio.saveArtifact({ ...draft, stateId: 'ready', schemaValues: { nota: 'ok' } }, second.revision)
    try { await studio.saveEditorialSchema({ ...definition, version: 2, fields: [] }, 1) } catch { incompatible = true }
    return { blocked, conflict, incompatible, ready, stored: await studio.listArtifacts(), schemas: await studio.listEditorialSchemas() }
  })
  expect(result.blocked).toBe(true)
  expect(result.conflict).toBe(true)
  expect(result.incompatible).toBe(true)
  expect(result.ready.revision).toBe(3)
  expect(result.stored[0].schemaValues).toEqual({ nota: 'ok' })
  expect(result.schemas.find((schema: { id: string }) => schema.id === 'schema-test')?.version).toBe(1)
})

test('damaged schema definitions leave existing pieces readable and disable writing', async ({ page }) => {
  await loadStudio(page)
  await startPiece(page, 'Peça preservada')
  await expectSaved(page)
  await button(page, 'Voltar ao Studio').click()
  await page.evaluate(async name => {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open(name)
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('studio-settings', 'readwrite')
      tx.objectStore('studio-settings').put({ malformed: true }, 'editorial-schemas')
      tx.oncomplete = () => resolve()
      tx.onabort = () => reject(tx.error)
    })
    db.close()
  }, DB_NAME)
  await page.reload()
  await button(page, 'Studio').click()
  await expect(page.getByText(/Não foi possível ler os schemas/)).toBeVisible()
  await expect(button(page, 'Nova peça')).toBeDisabled()
  await piece(page, 'Peça preservada').click()
  await expect(title(page)).toHaveValue('Peça preservada')
  await title(page).fill('Alteração não confirmada')
  await expect(saving(page)).toHaveText('Alterações pendentes')
  expect((await readPieces(page))[0].title).toBe('Peça preservada')
})

type StoredPiece = {
  id: string
  title: string
  content: string
  revision: number
  stateId?: string
  tagIds?: string[]
  createdAt?: number
  updatedAt?: number
}

async function loadStudio(page: Page) {
  await page.goto('/')
  await button(page, 'Studio').click()
}

async function expectSaved(page: Page) {
  await expect(saving(page)).toHaveText('Salvo')
}

async function startPiece(page: Page, name?: string) {
  await button(page, 'Nova peça').click()
  if (name) await title(page).fill(name)
}

async function readStore<T>(page: Page, store: string, key?: string): Promise<T> {
  return page.evaluate(async ({ name, store, key }) => {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const open = indexedDB.open(name)
      open.onsuccess = () => resolve(open.result)
      open.onerror = () => reject(open.error)
    })
    try {
      return await new Promise<T>((resolve, reject) => {
        const records = db.transaction(store).objectStore(store)
        const request = key === undefined ? records.getAll() : records.get(key)
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(request.error)
      })
    } finally {
      db.close()
    }
  }, { name: DB_NAME, store, key })
}

function readPieces(page: Page) {
  return readStore<StoredPiece[]>(page, 'artifacts')
}

function readStoredFilter(page: Page, view: string) {
  return readStore(page, 'studio-settings', 'view:' + view)
}

async function seedLegacy(page: Page, records: unknown[], holdOpen = false) {
  await page.route('**' + originFixture, route => route.fulfill({ contentType: 'text/html', body: '<title>Studio fixture</title>' }))
  await page.goto(originFixture)
  await page.evaluate(async ({ name, records, holdOpen }) => {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const open = indexedDB.open(name, 1)
      open.onupgradeneeded = () => open.result.createObjectStore('artifacts', { keyPath: 'id' })
      open.onsuccess = () => resolve(open.result)
      open.onerror = () => reject(open.error)
    })
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('artifacts', 'readwrite')
      for (const item of records) tx.objectStore('artifacts').put(item)
      tx.oncomplete = () => resolve()
      tx.onabort = () => reject(tx.error)
    })
    if (holdOpen) Object.assign(window, { heldStudioDatabase: db })
    else db.close()
  }, { name: DB_NAME, records, holdOpen })
}

async function blockWrites(page: Page, target: 'artifacts' | 'studio-settings') {
  await page.evaluate(target => {
    const original = IDBDatabase.prototype.transaction
    Object.assign(window, { restoreStudioWrites: () => { IDBDatabase.prototype.transaction = original } })
    IDBDatabase.prototype.transaction = function (stores, mode, options) {
      const list = typeof stores === 'string' ? [stores] : Array.from(stores)
      if (mode === 'readwrite' && list.includes(target) && (target !== 'studio-settings' || !list.includes('artifacts'))) {
        throw new DOMException('Injected write failure', 'QuotaExceededError')
      }
      return original.call(this, stores, mode, options)
    }
  }, target)
}

async function restoreWrites(page: Page) {
  await page.evaluate(() => (window as typeof window & { restoreStudioWrites: () => void }).restoreStudioWrites())
}

async function configureOption(page: Page, kind: 'estado' | 'tag', name: string, rename?: string) {
  const action = (rename ? 'Renomear ' : 'Criar ') + kind
  await button(page, action).click()
  const dialog = page.getByRole('dialog', exact(action))
  if (rename) await dialog.getByRole('button', exact(rename)).click()
  await dialog.getByRole('textbox', exact(kind === 'tag' ? 'Nome da tag' : 'Nome do estado')).fill(name)
  await dialog.getByRole('button', exact('Salvar ' + kind)).click()
  await expect(dialog).toBeHidden()
}

test('saves a blank draft immediately and restores both pieces from durable data', async ({ page }) => {
  await loadStudio(page)
  await expect(region(page, 'Todas as peças').getByText('Nenhuma peça salva ainda.')).toBeVisible()
  await startPiece(page)
  await expectSaved(page)
  expect(await readPieces(page)).toEqual([
    expect.objectContaining({ id: expect.any(String), title: '', content: '', stateId: 'draft', tagIds: [] }),
  ])
  const [blank] = await readPieces(page)
  await expect(button(page, 'Salvar peça')).toHaveCount(0)

  await page.reload()
  await expect(title(page)).toHaveValue('')
  await expect(body(page)).toHaveText('')
  await button(page, 'Voltar ao Studio').click()
  await piece(page, 'Sem título').click()
  await expect(title(page)).toHaveValue('')
  await title(page).fill('Primeira')
  await body(page).fill('Conteúdo confirmado')
  await expectSaved(page)
  await button(page, 'Configurações').click()
  await button(page, 'Studio').click()
  await expect(body(page)).toHaveText('Conteúdo confirmado')
  await button(page, 'Voltar ao Studio').click()

  await startPiece(page, 'Segunda')
  await expectSaved(page)
  await button(page, 'Voltar ao Studio').click()
  await expect(piece(page, 'Primeira')).toBeVisible()
  await expect(piece(page, 'Segunda')).toBeVisible()
  expect(await readPieces(page)).toEqual(expect.arrayContaining([
    expect.objectContaining({ id: blank.id, title: 'Primeira', content: 'Conteúdo confirmado' }),
    expect.objectContaining({ title: 'Segunda', content: '' }),
  ]))
  expect(await readPieces(page)).toHaveLength(2)
})

test('creation timestamp is retained across edits and old database versions cannot write', async ({ page }) => {
  await loadStudio(page)
  await startPiece(page)
  await expectSaved(page)
  const [initial] = await readPieces(page)
  expect(initial.createdAt).toEqual(expect.any(Number))
  expect(initial.updatedAt).toBe(initial.createdAt)

  await title(page).fill('Com data')
  await expectSaved(page)
  const [edited] = await readPieces(page)
  expect(edited.createdAt).toBe(initial.createdAt)
  expect(edited.revision).toBeGreaterThan(initial.revision)

  const olderVersion = await page.evaluate(name => new Promise<string>(resolve => {
    const request = indexedDB.open(name, 2)
    request.onsuccess = () => { request.result.close(); resolve('opened') }
    request.onerror = () => resolve(request.error?.name ?? 'unknown')
  }), DB_NAME)
  expect(olderVersion).toBe('VersionError')
  await page.reload()
  expect((await readPieces(page))[0].createdAt).toBe(initial.createdAt)
})

test('reuses the failed creation and preserves the last commit on later failure', async ({ page }) => {
  await loadStudio(page)
  await expect(button(page, 'Nova peça')).toBeEnabled()
  await page.evaluate(() => {
    const original = IDBObjectStore.prototype.add
    Object.assign(window, { restoreStudioWrites: () => { IDBObjectStore.prototype.add = original } })
    IDBObjectStore.prototype.add = function (value, key) {
      if (this.name === 'artifacts') {
        Object.assign(window, { failedStudioId: (value as { id: string }).id })
        throw new DOMException('Injected creation failure', 'QuotaExceededError')
      }
      return original.call(this, value, key)
    }
  })
  await startPiece(page, 'Falha')
  await body(page).fill('Rascunho na sessão')
  await expect(page.getByRole('alert')).toContainText('Não foi possível criar a peça')
  await expect(saving(page)).not.toHaveText('Salvo')
  expect(await readPieces(page)).toEqual([])

  await page.evaluate(() => window.addEventListener('beforeunload', event => {
    Object.assign(window, { studioLeaveWasGuarded: event.defaultPrevented })
  }, { once: true }))
  expect(await page.evaluate(() => {
    window.dispatchEvent(new Event('beforeunload', { cancelable: true }))
    return (window as typeof window & { studioLeaveWasGuarded?: boolean }).studioLeaveWasGuarded
  })).toBe(true)

  page.once('dialog', dialog => dialog.dismiss())
  await button(page, 'Voltar ao Studio').click()
  await expect(body(page)).toHaveText('Rascunho na sessão')
  await button(page, 'Configurações').click()
  await button(page, 'Studio').click()
  await expect(body(page)).toHaveText('Rascunho na sessão')
  const failedId = await page.evaluate(() => (window as typeof window & { failedStudioId: string }).failedStudioId)
  expect(failedId).toEqual(expect.any(String))
  await restoreWrites(page)
  await button(page, 'Tentar salvar novamente').click()
  await expectSaved(page)
  const [confirmed] = await readPieces(page)
  expect(confirmed).toMatchObject({ id: failedId, title: 'Falha', content: 'Rascunho na sessão' })
  expect(await readPieces(page)).toHaveLength(1)

  await blockWrites(page, 'artifacts')
  await body(page).fill('Ainda pendente')
  await expect(page.getByRole('alert')).toContainText('Não foi possível salvar')
  expect(await readPieces(page)).toEqual([confirmed])
  await expect(body(page)).toHaveText('Ainda pendente')
  page.once('dialog', dialog => dialog.accept())
  await page.reload()
  await expect(title(page)).toHaveValue('Falha')
  await expect(body(page)).toHaveText('Rascunho na sessão')
})

test('an older write confirmation never marks newer text as saved or discards it on return', async ({ page }) => {
  await loadStudio(page)
  await startPiece(page, 'Sequência')
  await expectSaved(page)
  await button(page, 'Voltar ao Studio').click()
  await piece(page, 'Sequência').click()
  await page.evaluate(() => {
    const original = IDBDatabase.prototype.transaction
    const awaiting: (() => void)[] = []
    Object.assign(window, { studioCompletions: awaiting })
    IDBDatabase.prototype.transaction = function (stores, mode, options) {
      const tx = original.call(this, stores, mode, options)
      if (mode !== 'readwrite') return tx
      Object.defineProperty(tx, 'oncomplete', {
        set(callback: IDBTransaction['oncomplete']) {
          tx.addEventListener('complete', event => awaiting.push(() => callback?.call(tx, event)), { once: true })
        },
      })
      return tx
    }
  })
  const pending = () => page.evaluate(() => (window as typeof window & { studioCompletions: unknown[] }).studioCompletions.length)
  const release = () => page.evaluate(() => (window as typeof window & { studioCompletions: (() => void)[] }).studioCompletions.shift()?.())
  await body(page).fill('Versão A')
  await expect.poll(pending).toBe(1)
  await body(page).fill('Versão B mais recente')
  expect((await readPieces(page))[0].content).toBe('Versão A')
  await expect(saving(page)).toHaveText('Salvando…')
  await button(page, 'Voltar ao Studio').click()
  await expect(body(page)).toHaveText('Versão B mais recente')
  await release()
  await expect.poll(pending).toBe(1)
  expect((await readPieces(page))[0].content).toBe('Versão B mais recente')
  await expect(saving(page)).not.toHaveText('Salvo')
  await release()
  await expect(piece(page, 'Sequência')).toBeFocused()
  await piece(page, 'Sequência').click()
  await expect(body(page)).toHaveText('Versão B mais recente')
  await expectSaved(page)
})

test('conflict preserves both versions and offers the conflicting text for copying', async ({ context, page }) => {
  await loadStudio(page)
  await startPiece(page, 'Compartilhada')
  await body(page).fill('Versão comum')
  await expectSaved(page)

  const second = await context.newPage()
  await loadStudio(second)
  await piece(second, 'Compartilhada').click()
  await body(page).fill('Conteúdo da primeira aba')
  await expectSaved(page)
  await body(second).fill('Conteúdo da segunda aba')
  await expect(second.getByRole('alert')).toContainText('alterada em outra aba')
  await expect(body(second)).toHaveText('Conteúdo da segunda aba')
  await expect(button(second, 'Tentar salvar novamente')).toHaveCount(0)
  expect((await readPieces(second))[0].content).toBe('Conteúdo da primeira aba')

  await second.evaluate(() => Object.defineProperty(navigator.clipboard, 'writeText', {
    value: () => Promise.reject(new DOMException('Clipboard unavailable', 'NotAllowedError')),
  }))
  await button(second, 'Copiar texto').click()
  const copy = second.getByRole('textbox', exact('Texto para copiar'))
  await expect(copy).toHaveValue('Conteúdo da segunda aba')
  await expect(copy).toBeFocused()
  expect(await copy.evaluate((element: HTMLTextAreaElement) => [element.selectionStart, element.selectionEnd]))
    .toEqual([0, 'Conteúdo da segunda aba'.length])

  second.once('dialog', dialog => dialog.accept())
  await button(second, 'Voltar ao Studio').click()
  await piece(second, 'Compartilhada').click()
  await expect(body(second)).toHaveText('Conteúdo da primeira aba')
})

test('upgrade waits for older connections and retains exact literal bytes and identity', async ({ context, page }) => {
  await seedLegacy(page, [legacy], true)
  const upgraded = await context.newPage()
  await loadStudio(upgraded)
  await expect(upgraded.getByRole('alert').filter({ hasText: 'Não foi possível ler as peças' })).toBeVisible()
  await expect(button(upgraded, 'Nova peça')).toBeDisabled()
  expect(await page.evaluate(() => new Promise<StoredPiece[]>((resolve, reject) => {
    const db = (window as typeof window & { heldStudioDatabase: IDBDatabase }).heldStudioDatabase
    const request = db.transaction('artifacts').objectStore('artifacts').getAll()
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  }))).toEqual([legacy])
  await page.evaluate(() => (window as typeof window & { heldStudioDatabase: IDBDatabase }).heldStudioDatabase.close())
  await button(upgraded, 'Tentar leitura novamente').click()
  await expect(upgraded.getByRole('table', exact('Rascunhos')).getByRole('button', exact(legacy.title))).toBeVisible()
  await expect(allPieces(upgraded).getByText('Sem data')).toBeVisible()
  await piece(upgraded, legacy.title).click()
  await expect(body(upgraded).locator('h1, em, li')).toHaveCount(0)
  expect(await body(upgraded).locator('p').allTextContents()).toEqual(legacy.content.split('\n'))
  expect(await readPieces(upgraded)).toEqual([legacy])

  await title(upgraded).fill('Legado renomeado')
  await expectSaved(upgraded)
  const updatedLegacy = await readPieces(upgraded)
  expect(updatedLegacy[0].createdAt).toBeUndefined()
  expect(updatedLegacy).toEqual([
    expect.objectContaining({ ...legacy, title: 'Legado renomeado', revision: 8, stateId: 'draft', tagIds: [] }),
  ])
})

test('invalid data remains intact and revision limit preserves the confirmed piece', async ({ page }) => {
  const invalid = { id: 'incorreto', content: 42 }
  const maximum = { ...legacy, revision: Number.MAX_SAFE_INTEGER }
  await seedLegacy(page, [invalid, maximum])
  await loadStudio(page)
  await expect(page.getByRole('alert').filter({ hasText: 'Não foi possível ler as peças' })).toBeVisible()
  await expect(button(page, 'Nova peça')).toBeDisabled()
  expect(await readPieces(page)).toEqual([invalid, maximum])

  await page.evaluate(async name => {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const open = indexedDB.open(name)
      open.onsuccess = () => resolve(open.result)
      open.onerror = () => reject(open.error)
    })
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('artifacts', 'readwrite')
      tx.objectStore('artifacts').delete('incorreto')
      tx.oncomplete = () => resolve()
      tx.onabort = () => reject(tx.error)
    })
    db.close()
  }, DB_NAME)
  await button(page, 'Tentar leitura novamente').click()
  await piece(page, legacy.title).click()
  await title(page).fill('Alteração que excede a revisão')
  await expect(page.getByRole('alert')).toContainText('limite de revisões')
  await expect(title(page)).toHaveValue('Alteração que excede a revisão')
  expect(await readPieces(page)).toEqual([maximum])
})

test('untitled legacy pieces expose distinct lines and open their own content', async ({ page }) => {
  const records = [
    { id: 'untitled-a', title: '', content: 'Primeira nota', revision: 1 },
    { id: 'untitled-b', title: '', content: 'Segunda nota', revision: 1 },
  ]
  await seedLegacy(page, records)
  await loadStudio(page)
  await piece(page, 'Sem título: Segunda nota').click()
  await expect(body(page)).toHaveText('Segunda nota')
  await button(page, 'Voltar ao Studio').click()
  await piece(page, 'Sem título: Primeira nota').click()
  await expect(body(page)).toHaveText('Primeira nota')
  expect(await readPieces(page)).toEqual(records)
})

test('classification and three view filters persist independently through renaming and reload', async ({ page }) => {
  await loadStudio(page)
  await startPiece(page, 'Artigo principal')
  await body(page).fill('Ação para revisão')
  await configureOption(page, 'tag', 'Pesquisa')
  await configureOption(page, 'tag', 'Escrita')
  await configureOption(page, 'estado', 'Em pausa')
  await button(page, 'Em pausa').click()
  await button(page, 'Revisão').click()
  await button(page, 'Pesquisa').click()
  await button(page, 'Escrita').click()
  await expectSaved(page)
  await button(page, 'Voltar ao Studio').click()

  await startPiece(page, 'Artigo com uma tag')
  await body(page).fill('Ação')
  await button(page, 'Revisão').click()
  await button(page, 'Pesquisa').click()
  await expectSaved(page)
  await button(page, 'Voltar ao Studio').click()
  await startPiece(page, 'Outro rascunho')
  await expectSaved(page)
  await button(page, 'Voltar ao Studio').click()

  const review = region(page, 'Em revisão')
  const drafts = region(page, 'Rascunhos')
  const all = region(page, 'Todas as peças')
  for (const view of [review, drafts, all]) await view.getByRole('button', exact('Mostrar filtros')).click()
  await review.getByRole('searchbox').fill('  ACAO ')
  await review.getByRole('button', exact('Pesquisa')).click()
  await review.getByRole('button', exact('Escrita')).click()
  await expect(review.getByRole('table').getByRole('button')).toHaveText(['Artigo principal'])
  await review.getByRole('button', exact('Salvar filtros')).click()
  await expect(review.getByText('Filtros salvos.')).toBeVisible()

  await drafts.getByRole('button', exact('Limpar filtros')).click()
  await expect(drafts.getByRole('table').getByRole('button')).toHaveCount(3)
  await drafts.getByRole('button', exact('Restaurar filtros')).click()
  await expect(drafts.getByRole('table').getByRole('button')).toHaveText(['Outro rascunho'])
  await all.getByRole('searchbox').fill('Outro')
  await all.getByRole('button', exact('Salvar filtros')).click()
  await expect(all.getByText('Filtros salvos.')).toBeVisible()
  await review.getByRole('table').getByRole('button', exact('Artigo principal')).click()
  await configureOption(page, 'estado', 'Por revisar', 'Revisão')
  await configureOption(page, 'estado', 'Em produção', 'Rascunho')
  await configureOption(page, 'tag', 'Pesquisa geral', 'Pesquisa')
  await button(page, 'Voltar ao Studio').click()

  await page.reload()
  await expect(review.getByRole('table').getByRole('button')).toHaveText(['Artigo principal'])
  await expect(review.getByText('Tag: Pesquisa geral')).toBeVisible()
  await expect(review.getByText('Estado: Por revisar')).toBeVisible()
  await expect(drafts.getByText('Estado: Em produção')).toBeVisible()
  await expect(all.getByRole('table').getByRole('button')).toHaveText(['Outro rascunho'])
  await startPiece(page, 'Após renomear')
  await expectSaved(page)
  await expect(button(page, 'Em produção')).toHaveAttribute('aria-pressed', 'true')
})

test('filters the complete compact table and retains the last saved combination after write failure', async ({ page }) => {
  const records = Array.from({ length: 6 }, (_, i) => ({ ...legacy, id: String(i), title: 'Peça ' + i, content: i === 5 ? 'Única ocorrência' : 'Comum' }))
  await seedLegacy(page, records)
  await loadStudio(page)
  const drafts = region(page, 'Rascunhos')
  await expect(drafts.getByRole('table').getByRole('button')).toHaveCount(4)
  await drafts.getByRole('button', { name: /Ver mais peças/ }).click()
  await expect(drafts.getByRole('table').getByRole('button')).toHaveCount(6)
  await drafts.getByRole('button', exact('Mostrar menos peças')).click()
  await drafts.getByRole('button', exact('Mostrar filtros')).click()
  await drafts.getByRole('searchbox').fill('UNICA')
  await expect(drafts.getByRole('table').getByRole('button')).toHaveText(['Peça 5'])
  await drafts.getByRole('button', exact('Salvar filtros')).click()
  await expect(drafts.getByText('Filtros salvos.')).toBeVisible()

  await blockWrites(page, 'studio-settings')
  await drafts.getByRole('searchbox').fill('inexistente')
  await expect(drafts.getByText('Nenhuma peça corresponde aos filtros.')).toBeVisible()
  await drafts.getByRole('button', exact('Salvar filtros')).click()
  await expect(drafts.getByRole('alert')).toContainText('Não foi possível salvar os filtros')
  await expect(drafts.getByText('Filtros salvos.')).toHaveCount(0)
  expect(await readStoredFilter(page, 'drafts')).toEqual({ text: 'UNICA', stateId: 'draft', tagIds: [] })
  await restoreWrites(page)
  await drafts.getByRole('button', exact('Tentar salvar filtros novamente')).click()
  await expect(drafts.getByText('Filtros salvos.')).toBeVisible()
  await page.reload()
  await expect(drafts.getByText('Texto: inexistente')).toBeVisible()
  await expect(drafts.getByText('Nenhuma peça corresponde aos filtros.')).toBeVisible()
  await expect(allPieces(page).getByRole('button')).toHaveCount(6)
})

test('an unavailable saved filter leaves pieces readable and cannot overwrite the saved filter', async ({ page }) => {
  await seedLegacy(page, [legacy])
  await loadStudio(page)
  const drafts = region(page, 'Rascunhos')
  await drafts.getByRole('button', exact('Mostrar filtros')).click()
  await drafts.getByRole('searchbox').fill('Peça')
  await drafts.getByRole('button', exact('Salvar filtros')).click()
  await expect(drafts.getByText('Filtros salvos.')).toBeVisible()

  await page.addInitScript(() => {
    const original = IDBObjectStore.prototype.get
    Object.assign(window, { restoreStudioFilterRead: () => { IDBObjectStore.prototype.get = original } })
    IDBObjectStore.prototype.get = function (key) {
      if (this.name === 'studio-settings' && key === 'view:drafts') throw new DOMException('Failed to read filter')
      return original.call(this, key)
    }
  })
  await page.reload()
  await expect(drafts.getByRole('alert')).toContainText('Não foi possível ler os filtros salvos')
  await expect(piece(page, legacy.title)).toBeVisible()
  await drafts.getByRole('button', exact('Mostrar filtros')).click()
  await drafts.getByRole('searchbox').fill('temporário')
  await expect(drafts.getByText('Nenhuma peça corresponde aos filtros.')).toBeVisible()
  await expect(drafts.getByRole('button', exact('Salvar filtros'))).toBeDisabled()
  await page.evaluate(() => (window as typeof window & { restoreStudioFilterRead: () => void }).restoreStudioFilterRead())
  expect(await readStoredFilter(page, 'drafts')).toEqual({ text: 'Peça', stateId: 'draft', tagIds: [] })
  await drafts.getByRole('button', exact('Tentar ler filtros novamente')).click()
  await expect(drafts.getByRole('alert')).toHaveCount(0)
  await expect(drafts.getByRole('searchbox')).toHaveValue('temporário')
  await expect(drafts.getByRole('button', exact('Salvar filtros'))).toBeEnabled()
})

test('Markdown applies only on typing, supports immediate undo and survives reload', async ({ page }) => {
  await loadStudio(page)
  await startPiece(page, 'Formatada')
  const editor = body(page)
  await editor.focus()
  await page.keyboard.type('# Cabeçalho')
  await expect(editor.locator('h1')).toHaveText('Cabeçalho')
  await page.keyboard.press('Enter')
  await page.keyboard.type('## Segundo')
  await expect(editor.locator('h2')).toHaveText('Segundo')
  await page.keyboard.press('Enter')
  await page.keyboard.type('### Terceiro')
  await expect(editor.locator('h3')).toHaveText('Terceiro')
  await page.keyboard.press('Enter')
  await page.keyboard.type('- Um item')
  await expect(editor.locator('li')).toHaveText('Um item')
  await page.keyboard.press('Enter')
  await page.keyboard.press('Enter')
  await page.keyboard.type('*itálico* **negrito**')
  await expect(editor.locator('em')).toHaveText('itálico')
  await expect(editor.locator('strong')).toHaveText('negrito')
  await page.keyboard.type(' *literal*')
  await page.keyboard.press('Control+z')
  await expect(editor.locator('em')).toHaveCount(1)
  await expect(editor).toContainText('*literal*')
  await page.keyboard.press('Enter')
  await editor.evaluate(element => {
    const clipboardData = new DataTransfer()
    clipboardData.setData('text/plain', '# Colagem literal\n- linha literal')
    element.dispatchEvent(new ClipboardEvent('paste', { clipboardData, bubbles: true, cancelable: true }))
  })
  await expect(editor).toContainText('# Colagem literal')
  await expect(editor.locator('h1')).toHaveCount(1)
  await expect(editor.locator('li')).toHaveCount(1)
  await expectSaved(page)
  await page.reload()
  await expect(title(page)).toHaveValue('Formatada')
  await expect(editor.locator('h3')).toHaveText('Terceiro')
  await expect(editor.locator('em')).toHaveText('itálico')
  await expect(editor.locator('strong')).toHaveText('negrito')
  await expect(editor).toContainText('*literal*')
  await expect(editor).toContainText('- linha literal')
})

test('narrow keyboard journey restores focus to the source and then to the table', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/')
  await expect(button(page, 'Abrir navegação')).toBeVisible()
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await expect(button(page, 'Modo escuro')).toBeFocused()
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  await expect(button(page, 'Studio')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  await button(page, 'Nova peça').focus()
  await page.keyboard.press('Enter')
  await expect(title(page)).toBeFocused()
  await page.keyboard.insertText('Só teclado')
  await page.keyboard.press('Tab')
  await expect(body(page)).toBeFocused()
  await page.keyboard.insertText('Conteúdo acessível')
  await expectSaved(page)
  await button(page, 'Voltar ao Studio').focus()
  await page.keyboard.press('Enter')
  await expect(button(page, 'Nova peça')).toBeFocused()

  const source = page.getByRole('table', exact('Rascunhos')).getByRole('button', exact('Só teclado'))
  await source.focus()
  await page.keyboard.press('Enter')
  await expect(title(page)).toBeFocused()
  await button(page, 'Voltar ao Studio').focus()
  await page.keyboard.press('Enter')
  await expect(source).toBeFocused()
  await page.keyboard.press('Enter')
  await button(page, 'Revisão').focus()
  await page.keyboard.press('Enter')
  await expectSaved(page)
  await button(page, 'Voltar ao Studio').focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', exact('Rascunhos'))).toBeFocused()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})
