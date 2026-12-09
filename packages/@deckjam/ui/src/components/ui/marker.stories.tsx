import preview from '../../../.storybook/preview'
import { CalendarDaysIcon } from 'lucide-react'
import { Marker, MarkerContent, MarkerIcon } from './marker'

const meta = preview.meta({ component: Marker })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <Marker className="max-w-72">
      <MarkerIcon><CalendarDaysIcon aria-hidden="true" /></MarkerIcon>
      <MarkerContent>Observações da revisão de dezembro</MarkerContent>
    </Marker>
  ),
})
