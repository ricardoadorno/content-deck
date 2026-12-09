import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { OpenDeliveriesChart, WeeklyDeliveriesChart } from './activity-charts'

const meta = preview.meta({ tags: ['ai-generated'] })
export default meta

export const Barras = meta.story({
  render: () => <WeeklyDeliveriesChart />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Ver dados em tabela', { exact: true }))
    await expect(canvas.getByRole('table', { name: 'Dados de entregas por semana' })).toBeVisible()
    await expect(canvas.getByRole('columnheader', { name: 'Concluídas' })).toBeVisible()
  },
})

export const Linha = meta.story({ render: () => <OpenDeliveriesChart /> })
