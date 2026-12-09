import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { NativeSelect, NativeSelectOption, NativeSelectOptGroup } from './native-select'

const meta = preview.meta({ component: NativeSelect })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <div className="flex max-w-72 flex-col gap-2">
      <label htmlFor="resumo-periodo">Período do resumo</label>
      <NativeSelect id="resumo-periodo" defaultValue="semana">
        <NativeSelectOptGroup label="Períodos fechados">
          <NativeSelectOption value="semana">Últimos 7 dias</NativeSelectOption>
          <NativeSelectOption value="mes">Último mês</NativeSelectOption>
        </NativeSelectOptGroup>
        <NativeSelectOption value="trimestre" disabled>Último trimestre</NativeSelectOption>
      </NativeSelect>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const select = canvas.getByRole('combobox', { name: 'Período do resumo' })
    await userEvent.selectOptions(select, 'mes')
    await expect(select).toHaveValue('mes')
    await expect(canvas.getByRole('option', { name: 'Último trimestre' })).toBeDisabled()
  },
})
