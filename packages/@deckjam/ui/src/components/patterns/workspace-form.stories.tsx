import preview from '../../../.storybook/preview'
import { expect, fn, waitFor, within } from 'storybook/test'
import { WorkspaceForm } from './workspace-form'

const meta = preview.meta({ component: WorkspaceForm, tags: ['ai-generated'] })
export default meta

export const Edicao = meta.story({ name: 'Edição' })
export const SomenteLeitura = meta.story({ name: 'Somente leitura', args: { disabled: true } })

export const Validacao = meta.story({
  name: 'Validação obrigatória',
  args: { onSave: fn() },
  play: async ({ canvas, userEvent, args }) => {
    const name = canvas.getByRole('textbox', { name: 'Nome do espaço' })
    await userEvent.clear(name)
    await userEvent.click(canvas.getByRole('button', { name: 'Salvar preferências' }))
    await expect(canvas.getByRole('alert')).toHaveTextContent('Informe um nome para o espaço.')
    await expect(name).toHaveFocus()
    await expect(args.onSave).not.toHaveBeenCalled()
  },
})

export const PreferenciasSalvas = meta.story({
  name: 'Preferências salvas',
  args: { onSave: fn() },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const team = canvas.getByRole('combobox', { name: 'Equipe responsável' })
    await userEvent.type(team, 'pesq')
    const body = within(canvasElement.ownerDocument.body)
    await expect(await body.findByRole('listbox', { name: 'Equipe responsável' })).toBeVisible()
    await userEvent.click(await body.findByRole('option', { name: 'Pesquisa' }))

    const privateSpace = canvas.getByRole('radio', { name: 'Somente pessoas convidadas' })
    await userEvent.click(privateSpace)
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Receber resumo semanal' }))
    const limit = canvas.getByRole('slider', { name: 'Limite de projetos ativos' })
    limit.focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(limit).toHaveAttribute('aria-valuetext', '25 projetos')

    await userEvent.click(canvas.getByRole('button', { name: 'Salvar preferências' }))
    await expect(args.onSave).toHaveBeenCalledWith({
      name: 'Núcleo de Produto', team: 'Pesquisa', visibility: 'private', notifications: false, limit: 25,
    })
    const feedback = await body.findByText('Preferências salvas', { selector: '[data-slot=toast-title]' })
    await waitFor(() => expect(feedback).toBeVisible())
  },
})
