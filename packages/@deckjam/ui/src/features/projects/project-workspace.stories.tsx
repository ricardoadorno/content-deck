import preview from '../../../.storybook/preview'
import { expect, within } from 'storybook/test'
import { ProjectWorkspace } from './project-workspace'

const meta = preview.meta({ component: ProjectWorkspace, tags: ['ai-generated'] })
export default meta

export const Projetos = meta.story({})
export const PrimeiroAcesso = meta.story({ args: { initial: [] } })

export const PorStatus = meta.story({
  play: async ({ canvas, userEvent }) => {
    const listView = canvas.getByRole('tab', { name: 'Lista' })
    const boardView = canvas.getByRole('tab', { name: 'Por status' })
    await userEvent.click(listView)
    await userEvent.keyboard('{ArrowRight}{Enter}')
    await expect(boardView).toHaveAttribute('aria-selected', 'true')
    await expect(within(canvas.getByRole('region', { name: 'Em andamento' })).getByText('Atlas de interfaces')).toBeVisible()
    await expect(canvas.getByRole('region', { name: 'Planejado' })).toBeVisible()
    await expect(canvas.getByRole('region', { name: 'Concluído' })).toBeVisible()
  },
})

export const TelaEstreita = meta.story({
  decorators: [(Story) => <div className="mx-auto max-w-80"><Story /></div>],
  args: {
    initial: [{
      id: 1,
      name: 'Inventário de identidade e comunicação visual para os produtos do ecossistema DeckJam',
      description: 'Pranchas, critérios de revisão e documentação de padrões em português.',
      status: 'done',
    }],
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: 'Por status' }))
    const concluded = within(canvas.getByRole('region', { name: 'Concluído' }))
    await expect(concluded.getByText(/Inventário de identidade e comunicação visual/)).toBeVisible()
    await expect(canvas.getAllByText('Nenhum projeto')).toHaveLength(2)
  },
})

export const SemResultados = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('searchbox', { name: 'Buscar projetos' }), 'entregas sem correspondência')
    await expect(canvas.getByText('Nenhum resultado')).toBeVisible()
  },
})

export const Criacao = meta.story({
  name: 'Criação com validação',
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Novo projeto' }))
    const body = within(canvasElement.ownerDocument.body)
    const dialog = within(await body.findByRole('dialog', { name: 'Novo projeto' }))
    const name = dialog.getByRole('textbox', { name: 'Nome do projeto' })
    const submit = dialog.getByRole('button', { name: 'Criar projeto' })
    await userEvent.click(submit)
    await expect(name).toHaveAttribute('aria-invalid', 'true')
    await userEvent.type(name, 'Mapa de dependências')
    await userEvent.click(submit)
    await expect(await canvas.findByText('Mapa de dependências', { exact: true })).toBeVisible()
  },
})
