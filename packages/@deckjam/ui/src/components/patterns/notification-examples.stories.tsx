import preview from '../../../.storybook/preview'
import { expect, waitFor, within } from 'storybook/test'
import { NotificationExamples } from './notification-examples'

const meta = preview.meta({ component: NotificationExamples, tags: ['ai-generated'] })
export default meta

export const Variantes = meta.story({})

export const Fechamento = meta.story({
  name: 'Fechar notificação',
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Erro' }))
    const body = within(canvasElement.ownerDocument.body)
    const title = await body.findByText('A sincronização falhou', { selector: '[data-slot=toast-title]' })
    await waitFor(() => expect(title).toBeVisible())
    await userEvent.click(await body.findByRole('button', { name: 'Fechar notificação' }))
    await waitFor(() => expect(title).not.toBeInTheDocument())
  },
})
