import { expect, fn, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ListFeedback } from '../patterns/list-feedback'

const copy = {
  title: 'Nenhuma coleção criada',
  description: 'Agrupe suas referências em uma coleção.',
  actionLabel: 'Criar coleção',
}

function Comparacao({ monocromatico = false, onReferencia, onCandidata }: {
  monocromatico?: boolean
  onReferencia: () => void
  onCandidata: () => void
}) {
  return (
    <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
      <section aria-labelledby="expressao-referencia" className="min-w-0">
        <h2 id="expressao-referencia" className="type-title">Referência</h2>
        <ListFeedback state="empty" illustration="folder" {...copy} onAction={onReferencia} />
      </section>
      <section aria-labelledby="expressao-candidata" className="min-w-0">
        <h2 id="expressao-candidata" className="type-title">Carta e moldura</h2>
        <div className={monocromatico ? '[&_[data-slot=empty-media]]:[--primary:var(--foreground)]' : undefined}>
          <ListFeedback state="empty" {...copy} onAction={onCandidata} />
        </div>
      </section>
    </div>
  )
}

const meta = preview.meta({
  component: Comparacao,
  args: { onReferencia: fn(), onCandidata: fn() },
  tags: ['ai-generated'],
})
export default meta

export const Cor = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const referencia = within(canvas.getByRole('region', { name: 'Referência' }))
    const candidata = within(canvas.getByRole('region', { name: 'Carta e moldura' }))
    await userEvent.click(referencia.getByRole('button', { name: 'Criar coleção' }))
    await userEvent.click(candidata.getByRole('button', { name: 'Criar coleção' }))
    await expect(args.onReferencia).toHaveBeenCalledTimes(1)
    await expect(args.onCandidata).toHaveBeenCalledTimes(1)
  },
})

export const Monocromatico = meta.story({
  name: 'Monocromático',
  args: { monocromatico: true },
})

export const TelaEstreita = meta.story({
  name: 'Tela estreita',
  decorators: [(Story) => <div className="mx-auto max-w-80"><Story /></div>],
})
