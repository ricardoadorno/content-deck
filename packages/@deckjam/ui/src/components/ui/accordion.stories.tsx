import preview from '../../../.storybook/preview'
import { expect } from 'storybook/test'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './accordion'

const meta = preview.meta({ component: Accordion })
export default meta

export const Interacao = meta.story({
  render: () => <Accordion><AccordionItem value="acesso"><AccordionTrigger>Como compartilhar um espaço com uma equipe grande?</AccordionTrigger><AccordionContent>Convide as pessoas pela página de configurações do espaço.</AccordionContent></AccordionItem><AccordionItem value="disabled" disabled><AccordionTrigger>Em breve</AccordionTrigger><AccordionContent>Indisponível.</AccordionContent></AccordionItem></Accordion>,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: /Como compartilhar/ })
    trigger.focus()
    await userEvent.keyboard('{Enter}')
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.getByText(/Convide as pessoas/)).toBeVisible()
    await userEvent.keyboard('{Enter}')
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  },
})
