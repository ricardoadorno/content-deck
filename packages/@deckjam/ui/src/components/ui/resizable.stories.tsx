import preview from '../../../.storybook/preview'
import { expect, waitFor } from 'storybook/test'
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from './resizable'

const meta = preview.meta({ component: ResizablePanelGroup })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <ResizablePanelGroup className="min-h-28 max-w-80 rounded-card border border-border">
      <ResizablePanel defaultSize="55%" minSize="25%"><p className="p-2">Projetos</p></ResizablePanel>
      <ResizableHandle withHandle aria-label="Ajustar largura dos painéis" />
      <ResizablePanel minSize="25%"><p className="p-2">Detalhes da entrega</p></ResizablePanel>
    </ResizablePanelGroup>
  ),
  play: async ({ canvas, userEvent }) => {
    const handle = canvas.getByRole('separator')
    handle.focus()
    const previousSize = handle.getAttribute('aria-valuenow')
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() => expect(handle.getAttribute('aria-valuenow')).not.toBe(previousSize))
  },
})
