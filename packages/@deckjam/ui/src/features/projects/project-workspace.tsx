import { useId, useRef, useState } from 'react'
import { Check, CircleDashed, Columns3, FolderOpen, List, Plus, Timer } from 'lucide-react'
import { Badge } from '#components/ui/badge'
import { Button } from '#components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '#components/ui/tabs'
import { ListFeedback } from '#components/patterns/list-feedback'
import { PageHeader } from '#components/patterns/page-header'
import { SearchToolbar } from '#components/patterns/search-toolbar'
import { normalizeSearch } from '#lib/search'
import { NewProjectDialog } from './new-project-dialog'

const statuses = {
  planned: { label: 'Planejado', variant: 'secondary', icon: CircleDashed },
  active: { label: 'Em andamento', variant: 'info', icon: Timer },
  done: { label: 'Concluído', variant: 'success', icon: Check },
} as const

type Status = keyof typeof statuses
const statusOrder: Status[] = ['planned', 'active', 'done']

interface Project {
  id: number
  name: string
  description: string
  status: Status
}

const filters = [
  { value: 'all', label: 'Todos os status' },
  ...statusOrder.map((value) => ({ value, label: statuses[value].label })),
]

const initialProjects: Project[] = [
  { id: 1, name: 'Atlas de interfaces', description: 'Referências e padrões para os próximos produtos.', status: 'active' },
  { id: 2, name: 'Estúdio de protótipos', description: 'Experimentos de fluxo e composição de interface.', status: 'planned' },
  { id: 3, name: 'Inventário de identidade e comunicação visual', description: 'Materiais, princípios e aplicações da marca.', status: 'done' },
]

function ProjectList({ projects, showStatus = false }: { projects: Project[]; showStatus?: boolean }) {
  return (
    <ul aria-label="Projetos" className="project-list">
      {projects.map((project) => {
        const { icon: StatusIcon, label, variant } = statuses[project.status]
        return (
          <li key={project.id} className="project-row">
            {showStatus && <span className="project-row-icon" aria-hidden="true"><FolderOpen /></span>}
            <div className="project-row-text">
              <p className="font-semibold">{project.name}</p>
              {project.description && <p className="text-sm/6 text-muted-foreground">{project.description}</p>}
            </div>
            {showStatus && <Badge variant={variant}><StatusIcon aria-hidden="true" data-icon="inline-start" />{label}</Badge>}
          </li>
        )
      })}
    </ul>
  )
}

export function ProjectWorkspace({ initial = initialProjects, id }: { initial?: Project[]; id?: string }) {
  const heading = useId()
  const nextId = useRef(Math.max(0, ...initial.map(({ id }) => id)) + 1)
  const newProjectButton = useRef<HTMLButtonElement>(null)
  const [projects, setProjects] = useState(initial)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [notice, setNotice] = useState('')
  const searchTerm = normalizeSearch(query)
  const results = projects.filter((project) =>
    (filter === 'all' || project.status === filter) &&
    normalizeSearch(`${project.name} ${project.description}`).includes(searchTerm),
  )

  function clearFilters() {
    setQuery('')
    setFilter('all')
  }

  function createProject(draft: Pick<Project, 'name' | 'description'>) {
    const project: Project = { ...draft, id: nextId.current++, status: 'planned' }
    setProjects((current) => [project, ...current])
    clearFilters()
    setNotice(`Projeto “${project.name}” criado.`)
  }

  const feedback = projects.length > 0 ? (
    <ListFeedback state="no-results" title="Nenhum resultado" description="Ajuste a busca ou limpe os filtros."
      actionLabel="Limpar filtros" onAction={clearFilters} />
  ) : (
    <ListFeedback state="empty" title="Nenhum projeto cadastrado" description="Crie um projeto para começar a organizar seu trabalho."
      actionLabel="Criar primeiro projeto" onAction={() => {
        newProjectButton.current?.focus()
        newProjectButton.current?.click()
      }} />
  )

  return (
    <section id={id} aria-labelledby={heading} className="project-workspace">
      <PageHeader id={heading} title="Projetos"
        actions={
          <NewProjectDialog onCreate={createProject} trigger={<Button ref={newProjectButton}><Plus aria-hidden="true" data-icon="inline-start" /> Novo projeto</Button>} />
        } />
      <div className="project-surface">
        <SearchToolbar searchLabel="Buscar projetos" filterLabel="Status do projeto" query={query} onQueryChange={setQuery}
          filter={filter} onFilterChange={setFilter} options={filters} onClear={clearFilters} />
        <Tabs defaultValue="list">
          <div className="project-view-bar">
            <TabsList aria-label="Visualização dos projetos" variant="line">
              <TabsTrigger value="list"><List aria-hidden="true" /> Lista</TabsTrigger>
              <TabsTrigger value="board"><Columns3 aria-hidden="true" /> Por status</TabsTrigger>
            </TabsList>
            <p className="text-sm text-muted-foreground" role="status">
              {results.length} {results.length === 1 ? 'projeto encontrado' : 'projetos encontrados'}
            </p>
          </div>
          <TabsContent value="list" className="project-view">
            {results.length > 0 ? <ProjectList projects={results} showStatus /> : feedback}
          </TabsContent>
          <TabsContent value="board" className="project-view">
            {results.length > 0 ? (
              <div className="project-board">
                {statusOrder.filter((status) => filter === 'all' || status === filter).map((status) => {
                  const group = results.filter((project) => project.status === status)
                  const { icon: StatusIcon, label } = statuses[status]
                  return (
                    <section key={status} className="project-status" aria-labelledby={`${heading}-${status}`}>
                      <h3 id={`${heading}-${status}`}>
                        <StatusIcon aria-hidden="true" /> {label}
                      </h3>
                      {group.length > 0 ? <ProjectList projects={group} /> : <p className="text-sm text-muted-foreground">Nenhum projeto</p>}
                    </section>
                  )
                })}
              </div>
            ) : feedback}
          </TabsContent>
        </Tabs>
      </div>
      <p role="status" className="sr-only">{notice}</p>
    </section>
  )
}

