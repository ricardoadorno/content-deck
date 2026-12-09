import preview from '../../../.storybook/preview'
import { FeedbackExamples } from '../catalog/component-showcase'
import { ListFeedback } from '../patterns/list-feedback'

const meta = preview.meta({ tags: ['ai-generated'] })
export default meta

export const AlertasEBadges = meta.story({ name: 'Alertas e badges', render: () => <FeedbackExamples /> })
export const SkeletonDeLista = meta.story({ name: 'Skeleton de lista', render: () => <ListFeedback state="loading" title="Carregando projetos" /> })
