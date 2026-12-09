import preview from '../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { Button } from './button'
import { ButtonGroup, ButtonGroupSeparator } from './button-group'

const meta = preview.meta({ component: ButtonGroup })
export default meta

const onExport = fn()

export const Exemplo = meta.story({
  render: () => (
    <ButtonGroup aria-label="Opções de exportação">
      <Button variant="outline" onClick={onExport}>Exportar</Button>
      <ButtonGroupSeparator />
      <Button variant="outline" disabled>Agendar</Button>
    </ButtonGroup>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Exportar' }))
    await expect(onExport).toHaveBeenCalledOnce()
    await expect(canvas.getByRole('button', { name: 'Agendar' })).toBeDisabled()
  },
})
