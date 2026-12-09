import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { ptBR } from 'react-day-picker/locale'
import { Calendar } from './calendar'

const meta = preview.meta({ component: Calendar })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <Calendar mode="single" locale={ptBR} defaultMonth={new Date(2026, 11, 1)}
      disabled={{ dayOfWeek: [0, 6] }}
      footer="Escolha um dia útil para a revisão."
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const date = canvas.getByRole('button', { name: /terça-feira, 8 de dezembro de 2026/i })
    await userEvent.click(date)
    await expect(date.closest('td')).toHaveAttribute('data-selected', 'true')
  },
})
