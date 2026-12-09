import preview from '../../../.storybook/preview'
import { ScrollArea } from './scroll-area'

const meta = preview.meta({ component: ScrollArea })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <ScrollArea className="h-24 max-w-72 rounded-card border border-border">
      <ul className="flex flex-col gap-3 p-3">
        <li>Planejamento da revisão trimestral</li>
        <li>Observações das equipes de suporte</li>
        <li>Consolidação dos pontos em aberto</li>
        <li>Publicação do relatório final</li>
      </ul>
    </ScrollArea>
  ),
})
