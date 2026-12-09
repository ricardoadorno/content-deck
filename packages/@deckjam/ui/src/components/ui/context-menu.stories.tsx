import preview from '../../../.storybook/preview'
import { expect, fireEvent, within } from 'storybook/test'
import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuGroup, ContextMenuCheckboxItem } from './context-menu'

const meta = preview.meta({ component: ContextMenu })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className="inline-flex rounded-control border border-input p-3" tabIndex={0}>
        Opções do relatório
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuCheckboxItem>Exibir observações</ContextMenuCheckboxItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByText('Opções do relatório')
    trigger.focus()
    fireEvent.contextMenu(trigger)
    const body = within(canvasElement.ownerDocument.body)
    const option = await body.findByRole('menuitemcheckbox', { name: 'Exibir observações' })
    await userEvent.click(option)
    fireEvent.contextMenu(trigger)
    await expect(await body.findByRole('menuitemcheckbox')).toHaveAttribute('aria-checked', 'true')
  },
})
