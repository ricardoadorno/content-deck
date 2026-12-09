import preview from '../../../.storybook/preview'
import { expect, waitFor, within } from 'storybook/test'
import { Button } from './button'
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from './popover'

const meta = preview.meta({ component: Popover })
export default meta

export const Teclado = meta.story({
  render: () => <Popover><PopoverTrigger render={<Button variant="outline" />}>Detalhes</PopoverTrigger><PopoverContent><PopoverHeader><PopoverTitle>Detalhes do espaço</PopoverTitle><PopoverDescription>Consulte as informações antes de compartilhar este espaço com outras pessoas.</PopoverDescription></PopoverHeader></PopoverContent></Popover>,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Detalhes' })
    trigger.focus()
    await userEvent.keyboard('{Enter}')
    const body = within(canvasElement.ownerDocument.body)
    await waitFor(() => expect(body.getByText('Detalhes do espaço')).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})
