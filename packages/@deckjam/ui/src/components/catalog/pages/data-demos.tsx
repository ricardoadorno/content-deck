import { createElement, lazy } from 'react'
import { CardExample } from '../component-showcase'
import { sampleDeliveries } from '../delivery-samples'
import { Progress, ProgressLabel, ProgressValue } from '#components/ui/progress'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '#components/ui/table'
import { DemoSurface } from './demo-surface'
import type { CategoryDemos } from './catalog-registry'

const ActivityCharts = lazy(() => import('#components/patterns/activity-charts'))

function TableDemo() {
  return (
    <DemoSurface>
      <Table className="min-w-100" containerProps={{ role: 'region', 'aria-label': 'Tabela rolável', tabIndex: 0 }}>
        <TableCaption>Três entregas recentes</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Entrega</TableHead>
            <TableHead scope="col">Equipe</TableHead>
            <TableHead scope="col" className="text-end">Tarefas</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sampleDeliveries.slice(0, 3).map((delivery) => (
            <TableRow key={delivery.id}>
              <TableCell className="max-w-58 font-medium whitespace-normal">{delivery.title}</TableCell>
              <TableCell className="whitespace-normal">{delivery.team}</TableCell>
              <TableCell className="text-end tabular-nums">{delivery.completed}/{delivery.total}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </DemoSurface>
  )
}

const demos = {
  card: CardExample,
  table: TableDemo,
  progress: () => (
    <DemoSurface>
      <div className="grid max-w-xl gap-5">
        <Progress value={32}><ProgressLabel>Revisão de componentes</ProgressLabel><ProgressValue /></Progress>
        <Progress value={100}><ProgressLabel>Inventário de referências</ProgressLabel><ProgressValue /></Progress>
      </div>
    </DemoSurface>
  ),
  chart: () => <ActivityCharts />,
} satisfies CategoryDemos<'dados'>

export default function DataDemos({ entryId }: { entryId: string }) {
  return createElement(demos[entryId as keyof typeof demos])
}
