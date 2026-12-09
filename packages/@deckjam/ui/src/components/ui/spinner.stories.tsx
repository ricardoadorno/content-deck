import preview from '../../../.storybook/preview'
import { Spinner } from './spinner'

const meta = preview.meta({ component: Spinner })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <p role="status" className="flex max-w-72 items-center gap-2">
      <Spinner aria-hidden="true" role="presentation" />
      Preparando o relatório de acompanhamento
    </p>
  ),
})
