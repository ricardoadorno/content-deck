import preview from '../../../.storybook/preview'
import { expect, waitFor, within } from 'storybook/test'
import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarGroup, MenubarCheckboxItem } from './menubar'

const meta = preview.meta({ component: Menubar })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Exibir</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup><MenubarCheckboxItem checked>Observações</MenubarCheckboxItem></MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole('menuitem', { name: 'Exibir' })
    trigger.focus()
    await userEvent.keyboard('{ArrowDown}')
    const body = within(canvasElement.ownerDocument.body)
    await expect(await body.findByRole('menuitemcheckbox', { name: 'Observações' })).toHaveAttribute('aria-checked', 'true')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})
