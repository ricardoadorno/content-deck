import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { Toggle } from './toggle'

const meta = preview.meta({ component: Toggle })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Toggle variant="outline">Fixar revisão</Toggle>
      <Toggle variant="outline" disabled>Fixar publicação</Toggle>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole('button', { name: 'Fixar revisão' })
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.getByRole('button', { name: 'Fixar publicação' })).toBeDisabled()
  },
})
