import preview from '../../../.storybook/preview'
import { expect, waitFor, within } from 'storybook/test'
import { Button } from './button'
import { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerFooter, DrawerClose } from './drawer'

const meta = preview.meta({ component: Drawer })
export default meta

export const Exemplo = meta.story({
  render: () => (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>Ver resumo</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Resumo da revisão</DrawerTitle>
          <DrawerDescription>As observações da equipe aparecem aqui antes da publicação da entrega.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter><DrawerClose render={<Button variant="outline" />}>Fechar resumo</DrawerClose></DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Ver resumo' })
    trigger.focus()
    await userEvent.keyboard('{Enter}')
    const body = within(canvasElement.ownerDocument.body)
    await expect(await body.findByRole('dialog', { name: 'Resumo da revisão' })).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})
