import preview from '../../../.storybook/preview'
import { expect, waitFor, within } from 'storybook/test'
import { DialogExample } from '../catalog/component-showcase'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './dialog'

const meta = preview.meta({ component: Dialog, tags: ['ai-generated'] })
export default meta

export const Teclado = meta.story({
  render: () => <DialogExample />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Ver detalhes' })
    trigger.focus()
    await userEvent.keyboard('{Enter}')
    const body = within(canvasElement.ownerDocument.body)
    const dialog = await body.findByRole('dialog', { name: 'Detalhes do espaço' })
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})

export const ConteudoLongo = meta.story({
  name: 'Conteúdo longo',
  render: () => (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Histórico de decisões de infraestrutura e identidade</DialogTitle>
          <DialogDescription>Cada registro inclui contexto, opções e evidências.</DialogDescription>
        </DialogHeader>
        <ol className="grid list-decimal gap-4 ps-5">
          {['Fundamentos de cor', 'Tipografia de interface', 'Geometria modular', 'Densidade e ritmo', 'Foco e navegação', 'Formulários e validação', 'Estados de lista', 'Revisão em telas pequenas'].map((topic) => (
            <li key={topic}><strong>{topic}</strong><p>Decisões registradas após revisão dos estados de uso típicos no playground.</p></li>
          ))}
        </ol>
      </DialogContent>
    </Dialog>
  ),
})
