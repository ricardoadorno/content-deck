import preview from '../../../.storybook/preview'
import { expect, waitFor, within } from 'storybook/test'
import { HoverCard, HoverCardTrigger, HoverCardContent } from './hover-card'

const meta = preview.meta({ component: HoverCard })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <HoverCard>
      <HoverCardTrigger href="#responsavel" delay={0} className="underline">Lia Martins</HoverCardTrigger>
      <HoverCardContent>Responsável pela coordenação das revisões do trimestre.</HoverCardContent>
    </HoverCard>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.hover(canvas.getByRole('link', { name: 'Lia Martins' }))
    const body = within(canvasElement.ownerDocument.body)
    await waitFor(() => expect(body.getByText(/coordenação das revisões/)).toBeVisible())
  },
})
