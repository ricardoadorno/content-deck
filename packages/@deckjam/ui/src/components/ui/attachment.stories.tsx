import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { useState } from 'react'
import { Attachment, AttachmentContent, AttachmentTitle, AttachmentDescription, AttachmentActions, AttachmentAction } from './attachment'

const meta = preview.meta({ component: Attachment })
export default meta

function AttachmentExample() {
  const [attached, setAttached] = useState(true)
  return attached ? (
    <Attachment className="max-w-80">
      <AttachmentContent>
        <AttachmentTitle>Relatório de acompanhamento trimestral.pdf</AttachmentTitle>
        <AttachmentDescription>PDF · 240 KB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction onClick={() => setAttached(false)}>Remover anexo</AttachmentAction>
      </AttachmentActions>
    </Attachment>
  ) : <p>Nenhum anexo</p>
}

export const Exemplo = meta.story({
  render: () => (
    <AttachmentExample />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Remover anexo' }))
    await expect(canvas.getByText('Nenhum anexo')).toBeVisible()
  },
})
