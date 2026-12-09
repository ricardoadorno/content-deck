import { useState, type ReactNode } from 'react'
import { cn } from 'cn'
import { expect, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Button } from '#components/ui/button'
import { DeliveryTable } from '#components/patterns/delivery-table'
import { ProjectWorkspace } from '#features/projects/project-workspace'
import { FieldExamples } from './component-showcase'
import { sampleDeliveries } from './delivery-samples'

const meta = preview.meta({ tags: ['ai-generated'] })
export default meta

function Comparison({ title, reference, candidate, referenceClass, children }: {
  title: string
  reference: string
  candidate: string
  referenceClass: string
  children: ReactNode
}) {
  const [selected, setSelected] = useState<'reference' | 'candidate'>('reference')

  return (
    <div className="grid gap-6">
      <h1 className="type-title">{title}</h1>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Amostra de comparação">
        <Button type="button" variant={selected === 'reference' ? 'default' : 'outline'} aria-pressed={selected === 'reference'} onClick={() => setSelected('reference')}>Referência · {reference}</Button>
        <Button type="button" variant={selected === 'candidate' ? 'default' : 'outline'} aria-pressed={selected === 'candidate'} onClick={() => setSelected('candidate')}>Candidata · {candidate}</Button>
      </div>
      <figure className="grid min-w-0 grid-cols-1 gap-3">
        <figcaption className="text-sm font-medium">{selected === 'reference' ? `Referência · ${reference}` : `Candidata · ${candidate}`}</figcaption>
        <h2 className="sr-only">Exemplo</h2>
        <div className={cn('min-w-0', selected === 'reference' && referenceClass)}>{children}</div>
      </figure>
    </div>
  )
}

export const Campos = meta.story({
  name: 'Espaço entre campos',
  render: () => (
    <Comparison title="Espaço entre campos" reference="20 px" candidate="16 px"
      referenceClass="[&_[data-slot=field-group]]:gap-y-5">
      <FieldExamples />
    </Comparison>
  ),
  play: async ({ canvas, userEvent }) => {
    for (const [selection, gap] of [['Referência', '20px'], ['Candidata', '16px']] as const) {
      await userEvent.click(canvas.getByRole('button', { name: new RegExp(`^${selection}`) }))
      const sample = canvas.getByRole('figure')
      const email = within(sample).getByRole('textbox', { name: 'E-mail' })
      await expect(email).toHaveAccessibleDescription('Informe um e-mail válido.')
      await expect(email.closest('[data-slot="field"]')).toHaveStyle({ rowGap: '8px' })
      await expect(email.closest('[data-slot="field-group"]')).toHaveStyle({ rowGap: gap })
      await userEvent.click(within(sample).getByText('E-mail', { selector: 'label' }))
      await expect(email).toHaveFocus()
    }
  },
})

const longProject = {
  id: 1,
  name: 'Inventário de identidade e comunicação visual para os produtos do ecossistema DeckJam',
  description: 'Pranchas, critérios de revisão e documentação de padrões em português.',
  status: 'done' as const,
}

export const Projetos = meta.story({
  name: 'Entrelinha das descrições',
  render: () => (
    <Comparison title="Entrelinha das descrições" reference="20 px" candidate="24 px"
      referenceClass="[&_.project-row-text>p+p]:leading-5">
      <ProjectWorkspace initial={[longProject]} />
    </Comparison>
  ),
  play: async ({ canvas, userEvent }) => {
    for (const [selection, lineHeight] of [['Referência', '20px'], ['Candidata', '24px']] as const) {
      await userEvent.click(canvas.getByRole('button', { name: new RegExp(`^${selection}`) }))
      const sample = canvas.getByRole('figure')
      await expect(within(sample).getByText(longProject.name)).toBeVisible()
      await expect(within(sample).getByText(longProject.description)).toHaveStyle({ lineHeight })
    }
  },
})

export const Entregas = meta.story({
  name: 'Densidade das entregas',
  render: () => (
    <Comparison title="Densidade das entregas" reference="8 px por lado da célula"
      candidate="4 px por lado da célula" referenceClass="[&_[data-slot=table-body]_td]:py-2">
      <DeliveryTable deliveries={sampleDeliveries} />
    </Comparison>
  ),
  play: async ({ canvas, userEvent }) => {
    const detailName = 'Abrir detalhes de Guia de manutenção e governança de componentes'
    const sizes = []
    for (const [selection, padding] of [['Referência', '8px'], ['Candidata', '4px']] as const) {
      await userEvent.click(canvas.getByRole('button', { name: new RegExp(`^${selection}`) }))
      const rows = within(canvas.getByRole('figure'))
      const longRow = within(rows.getByRole('row', { name: /HIN-31/ }))
      const count = longRow.getByRole('cell', { name: '0/5' })
      await expect(count).toHaveStyle({ paddingTop: padding, paddingBottom: padding })
      await expect(within(rows.getByRole('row', { name: /HIN-09/ })).getByText('12/12')).toBeVisible()
      const detail = rows.getByRole('button', { name: detailName }).getBoundingClientRect()
      sizes.push({ width: detail.width, height: detail.height })
    }
    expect(sizes[1]).toEqual(sizes[0])
  },
})
