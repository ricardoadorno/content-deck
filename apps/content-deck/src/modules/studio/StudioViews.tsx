import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Button } from '@deckjam/ui'
import { Alert, AlertDescription } from '@deckjam/ui/components/alert'
import { Badge } from '@deckjam/ui/components/badge'
import { TagColorMark } from './TagColorMark'
import { Input } from '@deckjam/ui/components/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@deckjam/ui/components/table'
import { formatInstant, instantFromMilliseconds } from '../editorial-dates/dates'
import {
  DRAFT_STATE_ID, REVIEW_STATE_ID, readViewFilters, saveViewFilters,
  type Artifact, type Classification, type ViewFilters, type ViewId,
} from './artifacts'

const VIEWS = {
  drafts: { title: 'Rascunhos', stateId: DRAFT_STATE_ID },
  review: { title: 'Em revisão', stateId: REVIEW_STATE_ID },
  all: { title: 'Todas as peças', stateId: null },
} as const
const EMPTY_FILTERS: ViewFilters = { text: '', stateId: null, tagIds: [] }
const COMPACT_LIMIT = 4

function displayInstant(value: number) {
  try { return <time dateTime={instantFromMilliseconds(value).toString()}>{formatInstant(value)}</time> }
  catch { return <span>Data indisponível ({value} ms desde 1970)</span> }
}

function defaults(id: ViewId): ViewFilters {
  return { ...EMPTY_FILTERS, stateId: VIEWS[id].stateId }
}

function searchText(value: string) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR')
}

function matches(item: Artifact, filters: ViewFilters, query: string) {
  return (!filters.stateId || item.stateId === filters.stateId)
    && filters.tagIds.every(id => item.tagIds.includes(id))
    && (!query || searchText(item.title).includes(query) || searchText(item.content).includes(query))
}

function sameFilters(a: ViewFilters, b: ViewFilters) {
  return a.text === b.text && a.stateId === b.stateId && a.tagIds.length === b.tagIds.length
    && a.tagIds.every(id => b.tagIds.includes(id))
}

function pieceTitle(item: Artifact) {
  return item.title.trim() || 'Sem título'
}

function pieceExcerpt(item: Artifact) {
  const compact = item.content.trim().replace(/\s+/g, ' ')
  return compact.length > 96 ? `${compact.slice(0, 95)}…` : compact
}

type Props = {
  id: ViewId
  items: Artifact[]
  states: Classification[]
  tags: Classification[]
  readState: 'loading' | 'ready' | 'error'
  onOpen: (item: Artifact, origin: HTMLElement, fallback: string) => void
}

export function StudioView({ id, items, states, tags, readState, onOpen }: Props) {
  const view = VIEWS[id]
  const heading = `studio-view-${id}`
  const [active, setActive] = useState(() => defaults(id))
  const [stored, setStored] = useState<ViewFilters | null>(null)
  const [filterRead, setFilterRead] = useState<'loading' | 'ready' | 'error'>('loading')
  const [write, setWrite] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const [filterOpen, setFilterOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [tableScrollable, setTableScrollable] = useState(false)
  const tableViewport = useRef<HTMLDivElement>(null)
  const filtersButton = useRef<HTMLButtonElement>(null)
  const filterInput = useRef<HTMLInputElement>(null)
  const filterEdited = useRef(false)
  const filterReading = useRef(false)
  const writing = useRef(false)

  async function read() {
    if (filterReading.current) return
    filterReading.current = true
    setFilterRead('loading')
    try {
      const result = await readViewFilters(id)
      setStored(result)
      if (!filterEdited.current) setActive(result ?? defaults(id))
      setFilterRead('ready')
    } catch {
      setFilterRead('error')
    } finally {
      filterReading.current = false
    }
  }

  useEffect(() => { void read() }, [id])

  useLayoutEffect(() => {
    const viewport = tableViewport.current
    if (!viewport) return
    const measure = () => setTableScrollable(viewport.scrollWidth > viewport.clientWidth)
    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    if (viewport.firstElementChild) observer.observe(viewport.firstElementChild)
    measure()
    return () => observer.disconnect()
  }, [readState])

  function edit(next: ViewFilters) {
    filterEdited.current = true
    setActive(next)
  }

  async function save() {
    if (filterRead !== 'ready' || writing.current) return
    writing.current = true
    setWrite('saving')
    const submitted = active
    try {
      await saveViewFilters(id, submitted)
      setStored(submitted)
      setWrite('saved')
    } catch {
      setWrite('error')
    } finally {
      writing.current = false
    }
  }

  const query = searchText(active.text.trim())
  const filtered = items.filter(item => matches(item, active, query))
  const compact = id !== 'all'
  const visible = compact && !expanded ? filtered.slice(0, COMPACT_LIMIT) : filtered
  const matchesTitle = new Map<string, number>()
  for (const item of filtered) {
    const title = pieceTitle(item)
    matchesTitle.set(title, (matchesTitle.get(title) ?? 0) + 1)
  }
  const stateName = (value: string) => states.find(state => state.id === value)?.name ?? 'Estado indisponível'
  const tagName = (value: string) => tags.find(tag => tag.id === value)?.name ?? 'Tag indisponível'
  const toggleTag = (value: string) => {
    edit({ ...active, tagIds: active.tagIds.includes(value) ? active.tagIds.filter(tag => tag !== value) : [...active.tagIds, value] })
  }
  const toggleState = (value: string) => edit({ ...active, stateId: active.stateId === value ? null : value })

  return (
    <section className={`studio-view${compact ? ' studio-view-compact' : ' studio-view-main'}`} aria-labelledby={heading}>
      <header className="studio-view-header">
        <h2 id={heading} tabIndex={-1}>{view.title}</h2>
        <Button
          ref={filtersButton}
          type="button"
          size="sm"
          variant="ghost"
          aria-expanded={filterOpen}
          aria-controls={`${heading}-filters`}
          onClick={() => setFilterOpen(!filterOpen)}
        >
          {filterOpen ? 'Ocultar filtros' : 'Mostrar filtros'}
        </Button>
      </header>
      <div className="studio-active-filters" role="group" aria-label="Filtros ativos">
        {!(active.stateId || active.tagIds.length || active.text.trim()) && <span className="hint">Sem filtros</span>}
        {active.stateId && <Badge variant="outline">Estado: {stateName(active.stateId)}</Badge>}
        {active.tagIds.map(tag => <Badge key={tag} variant="outline"><TagColorMark color={tags.find(item => item.id === tag)?.color} />Tag: {tagName(tag)}</Badge>)}
        {active.text.trim() && <Badge variant="outline">Texto: {active.text.trim()}</Badge>}
      </div>
      {filterRead === 'error' && readState === 'ready' && (
        <Alert variant="destructive" className="operation-alert">
          <AlertDescription>Não foi possível ler os filtros salvos. Você pode aplicar filtros temporários.</AlertDescription>
          <Button size="sm" variant="outline" onClick={() => { filtersButton.current?.focus(); void read() }}>
            Tentar ler filtros novamente
          </Button>
        </Alert>
      )}
      <div id={`${heading}-filters`} className="studio-filter-panel" hidden={!filterOpen}>
        <div className="control-group">
          <label htmlFor={`${heading}-search`}>Buscar por texto</label>
          <Input
            ref={filterInput}
            id={`${heading}-search`}
            type="search"
            value={active.text}
            onChange={event => edit({ ...active, text: event.target.value })}
            placeholder="Título ou conteúdo"
          />
        </div>
        {states.length > 0 && (
          <fieldset className="studio-choices">
            <legend>Estado</legend>
            <div className="studio-chip-list">
              {states.map(state => (
                <Button key={state.id} className="studio-chip" type="button" size="sm" variant={active.stateId === state.id ? 'secondary' : 'outline'}
                  aria-pressed={active.stateId === state.id} onClick={() => toggleState(state.id)}>{state.name}</Button>
              ))}
            </div>
          </fieldset>
        )}
        {tags.length > 0 && (
          <fieldset className="studio-choices">
            <legend>Tags</legend>
            <div className="studio-chip-list">
              {tags.map(tag => (
                <Button key={tag.id} className="studio-chip" type="button" size="sm" variant={active.tagIds.includes(tag.id) ? 'secondary' : 'outline'}
                aria-pressed={active.tagIds.includes(tag.id)} onClick={() => toggleTag(tag.id)}><TagColorMark color={tag.color} />{tag.name}</Button>
              ))}
            </div>
          </fieldset>
        )}
        <div className="studio-toolbar">
          <Button type="button" size="sm" variant="outline" onClick={() => edit(EMPTY_FILTERS)}>Limpar filtros</Button>
          <Button type="button" size="sm" variant="outline" onClick={() => edit(defaults(id))}>Restaurar filtros</Button>
          <Button type="button" size="sm" disabled={filterRead !== 'ready' || write === 'saving'} onClick={() => void save()}>Salvar filtros</Button>
        </div>
        {write === 'error' && (
          <Alert variant="destructive" className="operation-alert">
            <AlertDescription>Não foi possível salvar os filtros. A combinação atual continua em uso nesta sessão.</AlertDescription>
            <Button size="sm" variant="outline" disabled={filterRead !== 'ready'}
              onClick={() => { filterInput.current?.focus(); void save() }}>Tentar salvar filtros novamente</Button>
          </Alert>
        )}
        <p className="hint" role="status">
          {filterRead === 'loading' ? 'Lendo filtros…'
            : write === 'saving' ? 'Salvando filtros…'
            : write === 'saved' && stored && sameFilters(stored, active) ? 'Filtros salvos.' : ''}
        </p>
      </div>
      {readState === 'loading' && <p className="hint" aria-hidden="true">Carregando peças…</p>}
      {readState === 'error' && <p className="hint">Peças indisponíveis.</p>}
      {readState === 'ready' && (
        <>
          {!items.length && <p className="hint">Nenhuma peça salva ainda.</p>}
          {items.length > 0 && !filtered.length && <p className="hint">Nenhuma peça corresponde aos filtros.</p>}
          <Table aria-labelledby={heading} className="studio-table" containerProps={{
            ref: tableViewport,
            tabIndex: tableScrollable ? 0 : undefined,
            role: tableScrollable ? 'region' : undefined,
            'aria-label': tableScrollable ? `Dados da tabela: ${view.title}` : undefined,
            className: 'studio-table-viewport',
          }}>
            <TableHeader>
              <TableRow>
                <TableHead scope="col" className="studio-title-column">Título</TableHead>
                <TableHead scope="col" className="studio-state-column">Estado</TableHead>
                <TableHead scope="col">Tags</TableHead>
                {!compact && <TableHead scope="col" className="studio-date-column">Última alteração</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map(item => {
                const title = pieceTitle(item)
                const excerpt = title === 'Sem título' && (matchesTitle.get(title) ?? 0) > 1 ? pieceExcerpt(item) : ''
                return (
                  <TableRow key={item.id}>
                    <TableCell>
                      <Button
                        type="button"
                        variant="link"
                        className="studio-piece-link"
                        aria-label={excerpt ? `${title}: ${excerpt}` : undefined}
                        title={title}
                        onClick={event => onOpen(item, event.currentTarget, heading)}
                      >
                        <span>{title}</span>
                      </Button>
                      {excerpt && <span className="hint studio-piece-excerpt">{excerpt}</span>}
                    </TableCell>
                    <TableCell><Badge variant="secondary">{stateName(item.stateId)}</Badge></TableCell>
                    <TableCell>
                      <div className="studio-chip-list">
                        {item.tagIds.length ? item.tagIds.map(tag => <Badge key={tag} variant="outline"><TagColorMark color={tags.find(item => item.id === tag)?.color} />{tagName(tag)}</Badge>) : <span className="hint">Sem tags</span>}
                      </div>
                    </TableCell>
                    {!compact && (
                      <TableCell>
                        {item.updatedAt === undefined
                          ? <span className="hint">Sem data</span>
                          : displayInstant(item.updatedAt)}
                      </TableCell>
                    )}
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
          {compact && filtered.length > COMPACT_LIMIT && (
            <Button type="button" size="sm" variant="ghost" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
              {expanded ? 'Mostrar menos peças' : `Ver mais peças (${filtered.length - COMPACT_LIMIT})`}
            </Button>
          )}
        </>
      )}
    </section>
  )
}
