import preview from '../../../.storybook/preview'
import { expect, within } from 'storybook/test'
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarProvider, SidebarTrigger } from './sidebar'

const meta = preview.meta({ component: Sidebar })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <SidebarProvider defaultOpen={false} className="min-h-44">
      <Sidebar className="absolute">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#projetos" />}>Projetos</SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="relative min-h-44">
        <SidebarTrigger aria-label="Alternar navegação" />
      </SidebarInset>
    </SidebarProvider>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Alternar navegação' }))
    const body = within(canvasElement.ownerDocument.body)
    await expect(await body.findByRole('link', { name: 'Projetos' })).toBeVisible()
  },
})
