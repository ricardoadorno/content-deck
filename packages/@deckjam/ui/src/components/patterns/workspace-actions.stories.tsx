import preview from '../../../.storybook/preview'
import { expect, waitFor, within } from 'storybook/test'
import { ArchiveExample, WorkspaceActionMenu } from './workspace-actions'

const meta = preview.meta({ tags: ['ai-generated'] })
export default meta

export const Confirmacao = meta.story({
  name: 'Confirmação com foco em cancelar',
  render: () => <ArchiveExample />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Arquivar espaço' })
    await userEvent.click(trigger)
    const body = within(canvasElement.ownerDocument.body)
    const dialog = within(await body.findByRole('alertdialog', { name: 'Arquivar este espaço?' }))
    await waitFor(() => expect(dialog.getByRole('button', { name: 'Cancelar' })).toHaveFocus())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(trigger).toHaveFocus())
    await expect(canvas.queryByText('Arquivado', { exact: true })).not.toBeInTheDocument()
  },
})

export const ArquivamentoReversivel = meta.story({
  name: 'Arquivamento e desfazer',
  render: () => <ArchiveExample />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Arquivar espaço' }))
    const body = within(canvasElement.ownerDocument.body)
    const dialog = within(await body.findByRole('alertdialog', { name: 'Arquivar este espaço?' }))
    await userEvent.click(dialog.getByRole('button', { name: 'Confirmar arquivamento' }))
    await expect(canvas.getByText('Arquivado', { exact: true })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Arquivar espaço' })).toHaveAttribute('aria-disabled', 'true')
    const undo = await body.findByRole('button', { name: 'Desfazer' })
    await userEvent.click(undo)
    await expect(canvas.queryByText('Arquivado', { exact: true })).not.toBeInTheDocument()
    await waitFor(() => expect(undo).not.toBeInTheDocument())
  },
})

export const Menu = meta.story({
  name: 'Menu com preferência',
  render: () => <WorkspaceActionMenu />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Ações do espaço' })
    trigger.focus()
    await userEvent.keyboard('{ArrowDown}')
    const body = within(canvasElement.ownerDocument.body)
    const item = await body.findByRole('menuitemcheckbox', { name: 'Acompanhar atividade' })
    await userEvent.click(item)
    await expect(canvas.getByRole('status')).toHaveTextContent('Você acompanha a atividade deste espaço.')
  },
})
