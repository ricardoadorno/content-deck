import { useId, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown, PanelRight } from 'lucide-react'
import { Badge } from '#components/ui/badge'
import { Button } from '#components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#components/ui/card'
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '#components/ui/empty'
import { Progress, ProgressLabel, ProgressValue } from '#components/ui/progress'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '#components/ui/sheet'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '#components/ui/table'
import { normalizeSearch } from '#lib/search'
import { ListFeedback } from './list-feedback'
import { SearchToolbar } from './search-toolbar'

const stages = {
  planning: { label: 'Planejado', variant: 'secondary' },
  active: { label: 'Em andamento', variant: 'info' },
  review: { label: 'Em revisão', variant: 'warning' },
  done: { label: 'Concluído', variant: 'success' },
} as const

export interface Delivery {
  id: string
  title: string
  team: string
  stage: keyof typeof stages
  completed: number
  total: number
}

const filters = [
  { value: 'all', label: 'Todos os status' },
  ...Object.entries(stages).map(([value, { label }]) => ({ value, label })),
]

const collator = new Intl.Collator('pt-BR', { sensitivity: 'base' })

function DeliveryDetails({ delivery }: { delivery: Delivery }) {
  const stage = stages[delivery.stage]
  const percentage = delivery.total > 0 ? Math.round((delivery.completed / delivery.total) * 100) : 0

  return (
    <Sheet>
      <SheetTrigger render={
        <Button variant="ghost" size="icon-sm" aria-label={`Abrir detalhes de ${delivery.title}`}>
          <PanelRight aria-hidden="true" />
        </Button>
      } />
      <SheetContent className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>{delivery.title}</SheetTitle>
          <SheetDescription>Detalhes da entrega {delivery.id}.</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-5 px-4">
          <dl className="grid gap-4">
            <div><dt className="font-medium">Equipe</dt><dd className="text-muted-foreground">{delivery.team}</dd></div>
            <div><dt className="mb-1 font-medium">Status</dt><dd><Badge variant={stage.variant}>{stage.label}</Badge></dd></div>
          </dl>
          <Progress value={percentage}><ProgressLabel>Tarefas concluídas</ProgressLabel><ProgressValue /></Progress>
          <p className="text-sm text-muted-foreground">{delivery.completed} de {delivery.total} tarefas</p>
        </div>
        <SheetFooter><SheetClose render={<Button variant="outline" />}>Voltar à tabela</SheetClose></SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export function DeliveryTable({ deliveries }: { deliveries: readonly Delivery[] }) {
  const heading = useId()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [order, setOrder] = useState<'ascending' | 'descending' | 'none'>('none')
  const search = normalizeSearch(query)
  const matching = deliveries.filter(({ id, title, team, stage }) =>
    (filter === 'all' || filter === stage) && normalizeSearch(`${id} ${title} ${team}`).includes(search),
  )
  if (order !== 'none') {
    const direction = order === 'ascending' ? 1 : -1
    matching.sort((left, right) => direction * collator.compare(left.title, right.title))
  }
  const SortIcon = order === 'ascending' ? ArrowUp : order === 'descending' ? ArrowDown : ArrowUpDown

  function clear() {
    setQuery('')
    setFilter('all')
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle><h3 id={heading} className="type-title">Entregas do espaço</h3></CardTitle>
        <CardDescription>
          Filtre por status, ordene por nome ou abra os detalhes de uma entrega.
          {matching.length > 0 && <span className="mt-1 block sm:hidden">Role a tabela para ver as demais colunas.</span>}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex min-w-0 flex-col gap-4">
        {deliveries.length > 0 && <SearchToolbar searchLabel="Buscar entregas" filterLabel="Status da entrega" query={query}
          onQueryChange={setQuery} filter={filter} onFilterChange={setFilter} options={filters} onClear={clear} />}
        {deliveries.length === 0 ? (
          <Empty><EmptyHeader><EmptyTitle>Nenhuma entrega cadastrada</EmptyTitle>
            <EmptyDescription>As entregas aparecem aqui quando forem adicionadas ao espaço.</EmptyDescription>
          </EmptyHeader></Empty>
        ) : matching.length === 0 ? (
          <ListFeedback state="no-results" title="Nenhuma entrega encontrada" description="Busque por outro nome, identificador ou equipe."
            actionLabel="Limpar filtros" onAction={clear} />
        ) : (
          <Table className="min-w-140" containerProps={{ role: 'region', 'aria-labelledby': heading, tabIndex: 0 }}>
            <TableCaption className="sr-only">Lista de entregas</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead scope="col" aria-sort={order}>
                  <Button variant="ghost" size="sm" onClick={() => setOrder(order === 'ascending' ? 'descending' : 'ascending')}>
                    Nome da entrega <SortIcon data-icon="inline-end" aria-hidden="true" />
                  </Button>
                </TableHead>
                <TableHead scope="col">Equipe</TableHead>
                <TableHead scope="col">Status</TableHead>
                <TableHead scope="col" className="text-end">Tarefas</TableHead>
                <TableHead scope="col" className="text-end"><span className="sr-only">Detalhes</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="[&_td]:py-1">
              {matching.map((delivery) => (
                <TableRow key={delivery.id}>
                  <TableCell className="min-w-36 max-w-60 whitespace-normal">
                    <span className="block font-medium">{delivery.title}</span>
                    <span className="text-xs text-muted-foreground">{delivery.id}</span>
                  </TableCell>
                  <TableCell className="whitespace-normal">{delivery.team}</TableCell>
                  <TableCell><Badge variant={stages[delivery.stage].variant}>{stages[delivery.stage].label}</Badge></TableCell>
                  <TableCell className="text-end tabular-nums">{delivery.completed}/{delivery.total}</TableCell>
                  <TableCell className="text-end"><DeliveryDetails delivery={delivery} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
        {deliveries.length > 0 && <p role="status" className="text-sm text-muted-foreground">
          {matching.length} {matching.length === 1 ? 'entrega encontrada' : 'entregas encontradas'}
        </p>}
      </CardContent>
    </Card>
  )
}
