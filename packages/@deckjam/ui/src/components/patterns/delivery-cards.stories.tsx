import preview from '../../../.storybook/preview'
import { CompletionCard, DeliveryMetricCard } from './delivery-cards'

const meta = preview.meta({ tags: ['ai-generated'] })
export default meta

export const Metrica = meta.story({
  name: 'Métrica',
  render: () => <DeliveryMetricCard title="Entregas cadastradas" value={5} detail="Total no espaço de trabalho" />,
})
export const Planejada = meta.story({ render: () => <CompletionCard title="Guia de governança" completed={0} total={5} /> })
export const EmAndamento = meta.story({ render: () => <CompletionCard title="Atlas de interfaces" completed={6} total={10} /> })
export const Concluida = meta.story({ name: 'Concluída', render: () => <CompletionCard title="Inventário de marca" completed={12} total={12} /> })
