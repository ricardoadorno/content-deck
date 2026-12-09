import preview from '../../../.storybook/preview'
import { AspectRatio } from './aspect-ratio'

const meta = preview.meta({ component: AspectRatio })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <AspectRatio ratio={16 / 9} className="grid max-w-80 place-items-center rounded-card bg-muted p-4">
      <p>Área reservada para a prévia da entrega</p>
    </AspectRatio>
  ),
})
