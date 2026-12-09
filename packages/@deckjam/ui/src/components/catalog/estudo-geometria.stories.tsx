import { useId } from 'react'
import { expect, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card'
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, DialogTrigger,
} from '../ui/dialog'
import { Field, FieldLabel } from '../ui/field'
import { Input } from '../ui/input'

const families = [
  { name: 'Referência anterior', control: 10, card: 14, dialog: 14 },
  { name: 'A · Precisa', control: 5, card: 8, dialog: 12 },
  { name: 'B · Equilibrada', control: 8, card: 12, dialog: 18 },
] as const

type Family = (typeof families)[number]

function GeometrySample({ family }: { family: Family }) {
  const id = useId()
  // A família B lê os raios dos componentes instalados.
  const candidate = family !== families[2] ? family : undefined
  const controlStyle = { borderRadius: candidate?.control }
  const cardCorners = { borderBottomLeftRadius: candidate?.card, borderBottomRightRadius: candidate?.card }

  return (
    <section aria-labelledby={id} className="grid min-w-0 content-start gap-3">
      <header>
        <h2 id={id} className="type-title">{family.name}</h2>
        <p className="text-sm text-muted-foreground">
          Controles {family.control} · Cartão {family.card} · Diálogo {family.dialog} px
        </p>
      </header>
      <Card role="group" aria-labelledby={`${id}-title`} style={{ borderRadius: candidate?.card }}>
        <CardHeader style={{ borderTopLeftRadius: candidate?.card, borderTopRightRadius: candidate?.card }}>
          <CardTitle><h3 id={`${id}-title`}>Atlas de interfaces</h3></CardTitle>
          <CardDescription>Inventário de decisões de identidade e comunicação visual.</CardDescription>
        </CardHeader>
        <CardContent>
          <Field>
            <FieldLabel htmlFor={`${id}-team`}>Equipe responsável</FieldLabel>
            <Input id={`${id}-team`} defaultValue="Design de produto" readOnly style={controlStyle} />
          </Field>
        </CardContent>
        <CardFooter style={cardCorners}>
          <Dialog>
            <DialogTrigger render={<Button style={controlStyle} />}>Ver detalhes</DialogTrigger>
            <DialogContent style={{ borderRadius: candidate?.dialog }} showCloseButton={false}>
              <DialogHeader>
                <DialogTitle>Atlas de interfaces</DialogTitle>
                <DialogDescription>Inventário de decisões de identidade e comunicação visual.</DialogDescription>
              </DialogHeader>
              <p>Design de produto · Em andamento</p>
              <DialogFooter style={{ borderBottomLeftRadius: candidate?.dialog, borderBottomRightRadius: candidate?.dialog }}>
                <DialogClose render={<Button variant="outline" style={controlStyle} />}>Voltar à entrega</DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardFooter>
      </Card>
    </section>
  )
}

const meta = preview.meta({
  render: () => (
    <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
      {families.map((family) => <GeometrySample key={family.name} family={family} />)}
    </div>
  ),
})
export default meta

export const Comparacao = meta.story({
  name: 'Comparação com foco',
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)
    for (const family of families) {
      const sample = within(canvas.getByRole('region', { name: family.name }))
      const card = sample.getByRole('group', { name: 'Atlas de interfaces' })
      const input = sample.getByRole('textbox', { name: 'Equipe responsável' })
      const trigger = sample.getByRole('button', { name: 'Ver detalhes' })
      await expect(card).toHaveStyle({ borderTopLeftRadius: `${family.card}px` })
      await expect(input).toHaveStyle({ borderTopLeftRadius: `${family.control}px` })
      await expect(trigger).toHaveStyle({ borderTopLeftRadius: `${family.control}px` })
      await expect(trigger.closest('[data-slot="card-footer"]')).toHaveStyle({ borderBottomLeftRadius: `${family.card}px` })
      trigger.focus()
      await userEvent.keyboard('{Enter}')
      const dialog = await body.findByRole('dialog', { name: 'Atlas de interfaces' })
      await expect(dialog).toHaveStyle({ borderTopLeftRadius: `${family.dialog}px` })
      const close = within(dialog).getByRole('button', { name: 'Voltar à entrega' })
      await expect(close.closest('[data-slot="dialog-footer"]')).toHaveStyle({ borderBottomLeftRadius: `${family.dialog}px` })
      await userEvent.keyboard('{Escape}')
      await waitFor(() => expect(trigger).toHaveFocus())
    }
    within(canvas.getByRole('region', { name: families[0].name })).getByRole('button', { name: 'Ver detalhes' }).focus()
  },
})

export const DialogoReferencia = meta.story({
  name: 'Diálogo aberto · Referência anterior',
  play: async ({ canvas, canvasElement, userEvent }) => {
    const sample = within(canvas.getByRole('region', { name: 'Referência anterior' }))
    await userEvent.click(sample.getByRole('button', { name: 'Ver detalhes' }))
    const dialog = await within(canvasElement.ownerDocument.body).findByRole('dialog', { name: 'Atlas de interfaces' })
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(dialog).toHaveStyle({ borderTopLeftRadius: '14px' })
  },
})

export const DialogoPreciso = meta.story({
  name: 'Diálogo aberto · A precisa',
  play: async ({ canvas, canvasElement, userEvent }) => {
    const sample = within(canvas.getByRole('region', { name: 'A · Precisa' }))
    await userEvent.click(sample.getByRole('button', { name: 'Ver detalhes' }))
    const dialog = await within(canvasElement.ownerDocument.body).findByRole('dialog', { name: 'Atlas de interfaces' })
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(dialog).toHaveStyle({ borderTopLeftRadius: '12px' })
  },
})

export const DialogoAberto = meta.story({
  name: 'Diálogo aberto · B equilibrada',
  play: async ({ canvas, canvasElement, userEvent }) => {
    const sample = within(canvas.getByRole('region', { name: 'B · Equilibrada' }))
    await userEvent.click(sample.getByRole('button', { name: 'Ver detalhes' }))
    const dialog = await within(canvasElement.ownerDocument.body).findByRole('dialog', { name: 'Atlas de interfaces' })
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(dialog).toHaveStyle({ borderTopLeftRadius: '18px' })
    await waitFor(() => expect(within(dialog).getByRole('button', { name: 'Voltar à entrega' })).toHaveFocus())
  },
})
