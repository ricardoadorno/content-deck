import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { Button } from './button'
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from './collapsible'

const meta = preview.meta({ component: Collapsible })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <Collapsible className="max-w-72">
      <CollapsibleTrigger render={<Button variant="outline" />}>Histórico</CollapsibleTrigger>
      <CollapsibleContent className="mt-2">A equipe registrou duas revisões na última semana.</CollapsibleContent>
    </Collapsible>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Histórico' })
    trigger.focus()
    await userEvent.keyboard('{Enter}')
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.getByText(/registrou duas revisões/)).toBeVisible()
  },
})
