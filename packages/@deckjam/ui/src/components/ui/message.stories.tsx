import preview from '../../../.storybook/preview'
import { Avatar, AvatarFallback } from './avatar'
import { MessageGroup, Message, MessageAvatar, MessageContent, MessageHeader, MessageFooter } from './message'

const meta = preview.meta({ component: MessageGroup })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <MessageGroup className="max-w-72">
      <Message>
        <MessageAvatar><Avatar><AvatarFallback>LM</AvatarFallback></Avatar></MessageAvatar>
        <MessageContent>
          <MessageHeader>Lia Martins</MessageHeader>
          <p>Enviei o relatório de acompanhamento para revisão da equipe.</p>
          <MessageFooter><time dateTime="09:40">09h40</time></MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  ),
})
