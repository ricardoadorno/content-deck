import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { ToggleGroup, ToggleGroupItem } from './toggle-group'

const meta = preview.meta({ component: ToggleGroup })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <ToggleGroup aria-label="Visualização dos projetos" defaultValue={['lista']} variant="outline">
      <ToggleGroupItem value="lista">Lista</ToggleGroupItem>
      <ToggleGroupItem value="campos">Por status</ToggleGroupItem>
      <ToggleGroupItem value="agenda" disabled>Agenda</ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvas, userEvent }) => {
    const list = canvas.getByRole('button', { name: 'Lista' })
    list.focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Por status' })).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(canvas.getByRole('button', { name: 'Por status' })).toHaveAttribute('aria-pressed', 'true')
    await expect(list).toHaveAttribute('aria-pressed', 'false')
  },
})
