import preview from '../../../.storybook/preview'
import { expect, waitFor, within } from 'storybook/test'
import { SelectExamples } from '../catalog/component-showcase'

const meta = preview.meta({ tags: ['ai-generated'] })
export default meta

export const Estados = meta.story({ render: () => <SelectExamples /> })
export const SelecaoPorTeclado = meta.story({
  name: 'Seleção por teclado',
  render: () => <SelectExamples />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: /^Canal$/ })
    trigger.focus()
    await userEvent.keyboard('{ArrowDown}')
    const popup = within(canvasElement.ownerDocument.body)
    const listbox = await popup.findByRole('listbox')
    await waitFor(() => expect(listbox).toBeVisible())
    await userEvent.keyboard('{End}{Enter}')
    await expect(trigger).toHaveTextContent('Infraestrutura, operações e sistemas internos')
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})
