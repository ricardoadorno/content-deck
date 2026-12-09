import { expect, waitFor, within } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import CatalogPage from './catalog-page'

const meta = preview.meta({ component: CatalogPage, args: { path: '/catalogo' }, tags: ['ai-generated'] })
export default meta

export const Indice = meta.story({
  name: 'Índice com busca',
  play: async ({ canvas, userEvent }) => {
    const search = canvas.getByRole('searchbox', { name: 'Buscar componente ou padrão' })
    await userEvent.type(search, 'Checkbox')
    await expect(canvas.getByRole('link', { name: /^Checkbox$/ })).toHaveAttribute('href', '/catalogo/formularios/checkbox')
    await expect(canvas.queryByRole('link', { name: /^Chart$/ })).not.toBeInTheDocument()
  },
})

export const Formularios = meta.story({
  name: 'Categoria de formulários',
  args: { path: '/catalogo/formularios' },
  beforeEach: async () => { await import('./form-demos') },
  play: async ({ canvas, userEvent }) => {
    const checkbox = await canvas.findByRole('checkbox', { name: 'Selecionar materiais disponíveis' })
    await expect(checkbox).toHaveAttribute('aria-checked', 'mixed')
    await userEvent.click(checkbox)
    await expect(checkbox).toHaveAttribute('aria-checked', 'true')
    await expect(canvas.getByRole('checkbox', { name: 'Relatório de pesquisa' })).toHaveAttribute('aria-checked', 'true')
  },
})

export const PainelLateral = meta.story({
  name: 'Página de painel lateral',
  args: { path: '/catalogo/dialogos/sheet' },
  beforeEach: async () => { await import('./overlay-demos') },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = await canvas.findByRole('button', { name: 'Abrir painel lateral' })
    await userEvent.click(trigger)
    const body = within(canvasElement.ownerDocument.body)
    const panel = await body.findByRole('dialog', { name: 'Atlas de interfaces' })
    await waitFor(() => expect(panel).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})

export const Graficos = meta.story({
  name: 'Página de gráficos',
  args: { path: '/catalogo/dados/chart' },
  beforeEach: async () => {
    await Promise.all([import('./data-demos'), import('#components/patterns/activity-charts')])
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('heading', { name: 'Entregas por semana' })).toBeVisible()
    await expect(await canvas.findByRole('heading', { name: 'Entregas em aberto' })).toBeVisible()
  },
})
export const NaoEncontrada = meta.story({ name: 'Página não encontrada', args: { path: '/catalogo/dados/indisponivel' } })
