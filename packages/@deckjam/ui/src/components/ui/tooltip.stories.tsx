import preview from '../../../.storybook/preview'
import { expect, waitFor, within } from 'storybook/test'
import { Button } from './button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip'

const meta = preview.meta({ component: Tooltip })
export default meta

export const Foco = meta.story({
  render: () => <TooltipProvider><Tooltip><TooltipTrigger render={<Button variant="outline" />}>Compartilhar</TooltipTrigger><TooltipContent>Compartilhe o espaço com sua equipe</TooltipContent></Tooltip></TooltipProvider>,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Compartilhar' })
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.hover(trigger)
    await waitFor(() => expect(within(canvasElement.ownerDocument.body).getByText('Compartilhe o espaço com sua equipe')).toBeVisible())
    await userEvent.keyboard('{Escape}')
  },
})
