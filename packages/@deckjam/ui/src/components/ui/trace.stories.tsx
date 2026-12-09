import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { Trace, TraceLine, TraceTitle, TraceDescription, TraceCollapsible, TraceCollapsibleTrigger, TraceCollapsibleContent } from './trace'

const meta = preview.meta({ component: Trace })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <Trace className="max-w-72">
      <TraceLine><TraceTitle>Relatório preparado</TraceTitle></TraceLine>
      <TraceCollapsible>
        <TraceCollapsibleTrigger>Ver etapas da revisão</TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <TraceLine><TraceDescription>Conferência dos comentários pendentes.</TraceDescription></TraceLine>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Ver etapas da revisão' }))
    await expect(canvas.getByText('Conferência dos comentários pendentes.')).toBeVisible()
  },
})
