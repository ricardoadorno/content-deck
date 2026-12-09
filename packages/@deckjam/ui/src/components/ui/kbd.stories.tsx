import preview from '../../../.storybook/preview'
import { Kbd, KbdGroup } from './kbd'

const meta = preview.meta({ component: Kbd })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <p className="flex flex-wrap items-center gap-2">
      Buscar no catálogo
      <KbdGroup aria-label="Control mais K"><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup>
    </p>
  ),
})
