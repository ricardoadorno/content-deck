import preview from '../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { ListFeedback } from './list-feedback'

const meta = preview.meta({ component: ListFeedback, tags: ['ai-generated'] })
export default meta

export const PrimeiroAcesso = meta.story({ args: {
  state: 'empty', title: 'Nenhuma coleção criada', description: 'Agrupe suas referências em uma coleção.', actionLabel: 'Criar coleção', onAction: fn(),
} })
export const SemResultados = meta.story({ name: 'Sem resultados', args: {
  state: 'no-results', title: 'Nenhum resultado', description: 'Ajuste a busca ou limpe os filtros.', actionLabel: 'Limpar filtros', onAction: fn(),
} })
export const ErroRecuperavel = meta.story({
  name: 'Erro recuperável',
  args: {
    state: 'error', title: 'Falha ao carregar projetos', description: 'Tente buscar os dados novamente.', actionLabel: 'Tentar novamente', onAction: fn(),
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Tentar novamente' }))
    expect(args).toHaveProperty('onAction', expect.any(Function))
    if ('onAction' in args) await expect(args.onAction).toHaveBeenCalledTimes(1)
  },
})
