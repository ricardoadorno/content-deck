import preview from '../../../.storybook/preview'
import { expect, waitFor } from 'storybook/test'
import { MessageScrollerProvider, MessageScroller, MessageScrollerViewport, MessageScrollerContent, MessageScrollerItem } from './message-scroller'

const meta = preview.meta({ component: MessageScrollerProvider })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <MessageScrollerProvider>
      <MessageScroller className="h-28 max-w-72 rounded-card border border-border">
        <MessageScrollerViewport tabIndex={0} role="region" aria-label="Histórico da conversa">
          <MessageScrollerContent className="p-3">
            <MessageScrollerItem messageId="1">Iniciamos a revisão do relatório de acompanhamento.</MessageScrollerItem>
            <MessageScrollerItem messageId="2">A equipe de suporte registrou duas observações.</MessageScrollerItem>
            <MessageScrollerItem messageId="3">Encerramos a revisão às 17h.</MessageScrollerItem>
          {Array.from({ length: 10 }, (_, index) => <MessageScrollerItem key={index} messageId={`extra-${index}`}>Atualização de acompanhamento {index + 1}.</MessageScrollerItem>)}
          </MessageScrollerContent>
        </MessageScrollerViewport>
      </MessageScroller>
    </MessageScrollerProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    const history = canvas.getByRole('region', { name: 'Histórico da conversa' })
    history.focus()
    await userEvent.keyboard('{End}')
    await waitFor(() => expect(history.scrollHeight).toBeGreaterThan(history.clientHeight))
    await expect(history).toHaveFocus()
  },
})
