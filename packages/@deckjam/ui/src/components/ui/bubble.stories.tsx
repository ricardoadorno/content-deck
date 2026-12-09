import preview from '../../../.storybook/preview'
import { BubbleGroup, Bubble, BubbleContent } from './bubble'

const meta = preview.meta({ component: BubbleGroup })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <BubbleGroup className="max-w-72">
      <Bubble><BubbleContent>O relatório de acompanhamento está pronto para revisão.</BubbleContent></Bubble>
      <Bubble><BubbleContent>Incluí também as observações da equipe de suporte.</BubbleContent></Bubble>
    </BubbleGroup>
  ),
})
