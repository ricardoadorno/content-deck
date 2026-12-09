import preview from '../../../.storybook/preview'
import { Item, ItemGroup, ItemContent, ItemTitle, ItemDescription, ItemSeparator } from './item'

const meta = preview.meta({ component: Item })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <ItemGroup className="max-w-72">
      <Item role="listitem" variant="outline">
        <ItemContent>
          <ItemTitle>Relatório de acompanhamento</ItemTitle>
          <ItemDescription>Observações registradas pela equipe de suporte.</ItemDescription>
        </ItemContent>
      </Item>
      <ItemSeparator aria-hidden="true" />
      <Item role="listitem">
        <ItemContent><ItemTitle>Plano de revisão</ItemTitle><ItemDescription>Atualizado ontem.</ItemDescription></ItemContent>
      </Item>
    </ItemGroup>
  ),
})
