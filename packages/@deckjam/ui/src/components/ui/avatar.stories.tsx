import preview from '../../../.storybook/preview'
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from './avatar'

const meta = preview.meta({ component: Avatar })
export default meta

export const Iniciais = meta.story({
  render: () => <AvatarGroup aria-label="Participantes"><Avatar size="sm"><AvatarFallback>AL</AvatarFallback></Avatar><Avatar><AvatarFallback>BC</AvatarFallback></Avatar><Avatar size="lg"><AvatarFallback>DE</AvatarFallback></Avatar><AvatarGroupCount>+3</AvatarGroupCount></AvatarGroup>,
})
