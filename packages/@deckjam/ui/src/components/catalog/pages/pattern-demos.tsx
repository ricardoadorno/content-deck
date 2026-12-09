import { createElement, lazy, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { featuredDelivery, sampleDeliveries } from '../delivery-samples'
import { CompletionCard, DeliveryMetricCard } from '#components/patterns/delivery-cards'
import { DeliveryTable } from '#components/patterns/delivery-table'
import { FormActions } from '#components/patterns/form-actions'
import { ListFeedback } from '#components/patterns/list-feedback'
import { NotificationExamples } from '#components/patterns/notification-examples'
import { PageHeader } from '#components/patterns/page-header'
import { SearchToolbar } from '#components/patterns/search-toolbar'
import { ArchiveExample, WorkspaceActionMenu } from '#components/patterns/workspace-actions'
import { WorkspaceForm } from '#components/patterns/workspace-form'
import { Alert, AlertDescription, AlertTitle } from '#components/ui/alert'
import { Button, buttonVariants } from '#components/ui/button'
import { ProjectWorkspace } from '#features/projects/project-workspace'
import { normalizeSearch } from '#lib/search'
import { DemoSurface } from './demo-surface'
import type { CategoryDemos } from './catalog-registry'

const ActivityCharts = lazy(() => import('#components/patterns/activity-charts'))

function ListStatesDemo() {
  const [recovered, setRecovered] = useState(false)
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <DemoSurface><ListFeedback state="loading" title="Carregando entregas" /></DemoSurface>
      <DemoSurface>
        <ListFeedback state="empty" title="Nenhuma coleção criada" description="Conheça o fluxo de criação de projetos."
          actionLabel="Ver playground" onAction={() => window.location.assign('/#playground')} />
      </DemoSurface>
      <DemoSurface>
        <ListFeedback state="no-results" title="Nenhum resultado" description="Ajuste a consulta para localizar as entregas."
          actionLabel="Abrir busca" onAction={() => window.location.assign('/catalogo/padroes/busca-e-filtros')} />
      </DemoSurface>
      <DemoSurface>
        {recovered ? (
          <Alert variant="success" role="status"><AlertTitle>Lista atualizada</AlertTitle><AlertDescription>As entregas estão disponíveis.</AlertDescription></Alert>
        ) : (
          <ListFeedback state="error" title="Falha ao carregar entregas" description="Tente buscar os dados novamente."
            actionLabel="Tentar novamente" onAction={() => setRecovered(true)} />
        )}
      </DemoSurface>
    </div>
  )
}

const filters = [{ value: 'all', label: 'Todos os status' }, { value: 'active', label: 'Em andamento' }, { value: 'done', label: 'Concluídas' }]

function FiltersDemo() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const results = sampleDeliveries.filter((delivery) =>
    (filter === 'all' || delivery.stage === filter) && normalizeSearch(delivery.title).includes(normalizeSearch(query)),
  )
  return (
    <DemoSurface>
      <div className="grid gap-4">
        <SearchToolbar searchLabel="Buscar entregas" filterLabel="Status da entrega" query={query} onQueryChange={setQuery}
          filter={filter} onFilterChange={setFilter} options={filters} onClear={() => { setQuery(''); setFilter('all') }} />
        <p role="status" className="text-sm text-muted-foreground">
          {results.length} {results.length === 1 ? 'entrega encontrada' : 'entregas encontradas'}
        </p>
        {results.length > 0 && <ul className="list-disc ps-5 text-sm">{results.map(({ id, title }) => <li key={id}>{title}</li>)}</ul>}
      </div>
    </DemoSurface>
  )
}

function FormActionsDemo() {
  const [message, setMessage] = useState('')
  return (
    <DemoSurface>
      <form className="grid gap-3" onSubmit={(event) => { event.preventDefault(); setMessage('Alterações salvas.') }}>
        <p className="min-h-5 text-sm text-muted-foreground" role="status">{message}</p>
        <FormActions>
          <Button type="button" variant="outline" onClick={() => setMessage('Edição descartada.')}>Cancelar</Button>
          <Button type="submit">Salvar alterações</Button>
        </FormActions>
      </form>
    </DemoSurface>
  )
}

const demos = {
  preferencias: WorkspaceForm,
  'cartoes-de-entregas': () => (
    <div className="grid gap-4 sm:grid-cols-2">
      <DeliveryMetricCard title="Entregas cadastradas" value={sampleDeliveries.length} detail="Total no espaço de trabalho" />
      <CompletionCard title={featuredDelivery.title} completed={featuredDelivery.completed} total={featuredDelivery.total} />
    </div>
  ),
  'tabela-de-entregas': () => <DeliveryTable deliveries={sampleDeliveries} />,
  atividade: () => <ActivityCharts />,
  arquivamento: () => <DemoSurface><ArchiveExample /></DemoSurface>,
  'menu-do-espaco': () => <DemoSurface><WorkspaceActionMenu /></DemoSurface>,
  notificacoes: () => <DemoSurface><NotificationExamples /></DemoSurface>,
  'estados-de-lista': ListStatesDemo,
  'cabecalho-de-pagina': () => (
    <DemoSurface>
      <PageHeader id="catalog-header-example" title="Projetos" description="Planeje e acompanhe as entregas da equipe."
        actions={<a className={buttonVariants()} href="/#playground">Abrir playground <ArrowRight data-icon="inline-end" aria-hidden="true" /></a>} />
    </DemoSurface>
  ),
  'busca-e-filtros': FiltersDemo,
  'acoes-do-formulario': FormActionsDemo,
  projetos: () => <ProjectWorkspace />,
} satisfies CategoryDemos<'padroes'>

export default function PatternDemos({ entryId }: { entryId: string }) {
  return createElement(demos[entryId as keyof typeof demos])
}
