import preview from '../../../.storybook/preview'
import { expect, waitFor, within } from 'storybook/test'
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink } from './navigation-menu'

const meta = preview.meta({ component: NavigationMenu })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <NavigationMenu aria-label="Navegação do catálogo">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Catálogo</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#componentes">Componentes</NavigationMenuLink>
            <NavigationMenuLink href="#padroes">Padrões de composição</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Catálogo' })
    trigger.focus()
    await userEvent.keyboard('{Enter}')
    const body = within(canvasElement.ownerDocument.body)
    await waitFor(() => expect(body.getByRole('link', { name: 'Padrões de composição' })).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})
