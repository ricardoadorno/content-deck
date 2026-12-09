import preview from '../../../.storybook/preview'
import { FieldExamples } from '../catalog/component-showcase'
import { Field, FieldDescription, FieldLabel } from './field'
import { Textarea } from './textarea'

const meta = preview.meta({ component: Field, tags: ['ai-generated'] })
export default meta

export const Estados = meta.story({ render: () => <FieldExamples /> })
export const TextoLongo = meta.story({
  name: 'Texto longo',
  render: () => (
    <Field>
      <FieldLabel htmlFor="briefing">Resumo do projeto</FieldLabel>
      <Textarea id="briefing" aria-describedby="briefing-hint" defaultValue="Inventário de aplicações da marca e registros de decisões de interface." />
      <FieldDescription id="briefing-hint">Compartilhe o objetivo e a etapa atual.</FieldDescription>
    </Field>
  ),
})
