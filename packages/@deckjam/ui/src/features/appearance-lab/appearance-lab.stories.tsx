import preview from '../../../.storybook/preview'
import { expect, screen } from 'storybook/test'
import AppearanceLab from './appearance-lab'

const meta = preview.meta({ component: AppearanceLab, tags: ['ai-generated'] })
export default meta

export const CombinacoesProntas = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText('Atende ao contraste AA')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Título editorial' }))
    await expect(canvas.getByRole('combobox', { name: 'Fonte' })).toHaveTextContent('Bricolage Grotesque')
    await expect(canvas.getByText('Mínimo 3:1 para texto grande.')).toBeVisible()
  },
})

export const ContrasteInsuficiente = meta.story({
  play: async ({ canvas, userEvent }) => {
    const foreground = canvas.getByRole('combobox', { name: 'Cor do texto' })
    await userEvent.click(foreground)
    await userEvent.click(await screen.findByRole('option', { name: 'Canvas (background)' }))
    await expect(canvas.getByText('Contraste insuficiente')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Salvar combinação' })).toBeDisabled()

    const suggestion = canvas.getAllByRole('button', { name: /^Usar / })[0]
    await userEvent.click(suggestion)
    await expect(suggestion).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.getByText('Atende ao contraste AA')).toBeVisible()
  },
})

export const CombinacaoSalva = meta.story({
  play: async ({ canvas, userEvent }) => {
    const save = canvas.getByRole('button', { name: 'Salvar combinação' })
    await userEvent.click(save)
    await expect(canvas.getByText('Informe um nome para a combinação.')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Título editorial' }))
    await userEvent.type(canvas.getByRole('textbox', { name: 'Nome da combinação' }), 'Título do inventário de referências')
    await userEvent.click(save)
    const saved = canvas.getByRole('button', { name: 'Aplicar Título do inventário de referências' })
    await expect(saved).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Leitura' }))
    await userEvent.click(saved)
    await expect(canvas.getByRole('combobox', { name: 'Tamanho' })).toHaveTextContent('32 px')
  },
})
