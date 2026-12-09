import preview from '../../../.storybook/preview'
import { expect, waitFor, within } from 'storybook/test'
import { sampleDeliveries } from '../catalog/delivery-samples'
import { DeliveryTable } from './delivery-table'

const meta = preview.meta({
  component: DeliveryTable,
  args: { deliveries: sampleDeliveries },
  tags: ['ai-generated'],
})
export default meta

export const Entregas = meta.story({})
export const SemEntregas = meta.story({ name: 'Sem entregas', args: { deliveries: [] } })

export const OrdenacaoEDetalhe = meta.story({
  name: 'Ordenação e detalhes',
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Nome da entrega' }))
    const column = canvas.getByRole('columnheader', { name: 'Nome da entrega' })
    await expect(column).toHaveAttribute('aria-sort', 'ascending')
    await expect(canvas.getAllByRole('row')[1]).toHaveTextContent('Atlas de interfaces')

    const trigger = canvas.getByRole('button', { name: 'Abrir detalhes de Atlas de interfaces' })
    await userEvent.click(trigger)
    const body = within(canvasElement.ownerDocument.body)
    const panel = await body.findByRole('dialog', { name: 'Atlas de interfaces' })
    await waitFor(() => expect(panel).toBeVisible())
    await expect(within(panel).getByRole('progressbar', { name: 'Tarefas concluídas' })).toHaveAttribute('aria-valuenow', '60')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})

export const FiltroSemResultados = meta.story({
  name: 'Busca sem resultados',
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('searchbox', { name: 'Buscar entregas' }), 'projeto inexistente')
    await expect(canvas.getByText('Nenhuma entrega encontrada')).toBeVisible()
    await expect(canvas.getByRole('status')).toHaveTextContent('0 entregas encontradas')
    await userEvent.click(canvas.getByRole('button', { name: 'Limpar filtros' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('5 entregas encontradas')
  },
})
