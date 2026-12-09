import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { CardExample, SettingsExamples } from '../catalog/component-showcase'

const meta = preview.meta({ tags: ['ai-generated'] })
export default meta

export const Cartao = meta.story({ name: 'Cartão', render: () => <CardExample /> })
export const AbasEPreferencias = meta.story({
  name: 'Abas e preferências',
  render: () => <SettingsExamples />,
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole('switch', { name: 'Notificações do projeto' })
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(canvas.getByRole('tab', { name: 'Atividade' }))
    await expect(canvas.getByRole('tabpanel', { name: 'Atividade' })).toHaveTextContent('Nenhuma alteração recente.')
  },
})
