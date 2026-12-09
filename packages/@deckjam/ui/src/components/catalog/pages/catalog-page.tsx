import { createElement, lazy, Suspense, useEffect, useId, useRef, useState } from 'react'
import { cn } from 'cn'
import { ArrowRight, ArrowUpRight, ChartNoAxesColumnIncreasing, ChevronRight, Layers3, PanelsTopLeft, Search, SlidersHorizontal, SquareMousePointer, X, Zap } from 'lucide-react'
import { ListFeedback } from '#components/patterns/list-feedback'
import { buttonVariants } from '#components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '#components/ui/card'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '#components/ui/input-group'
import { Skeleton } from '#components/ui/skeleton'
import { normalizeSearch } from '#lib/search'
import { catalogCategories, catalogHref, catalogRoot } from './catalog-registry'
import type { CatalogCategory, CatalogCategoryId, CatalogEntry } from './catalog-registry'

const categoryAppearance = {
  acoes: { Icon: SquareMousePointer, tone: 'indigo' },
  formularios: { Icon: SlidersHorizontal, tone: 'jade' },
  dados: { Icon: ChartNoAxesColumnIncreasing, tone: 'indigo' },
  feedback: { Icon: Zap, tone: 'orange' },
  dialogos: { Icon: Layers3, tone: 'jade' },
  padroes: { Icon: PanelsTopLeft, tone: 'indigo' },
} satisfies Record<CatalogCategoryId, { Icon: typeof Search; tone: string }>

const demoModules = {
  acoes: lazy(() => import('./action-demos')),
  formularios: lazy(() => import('./form-demos')),
  dados: lazy(() => import('./data-demos')),
  feedback: lazy(() => import('./feedback-demos')),
  dialogos: lazy(() => import('./overlay-demos')),
  padroes: lazy(() => import('./pattern-demos')),
}

function Breadcrumbs({ category, entry }: { category?: CatalogCategory; entry?: CatalogEntry }) {
  const links = [
    { label: 'Início', href: '/' },
    { label: 'Catálogo', href: catalogRoot },
    ...(category ? [{ label: category.name, href: catalogHref(category) }] : []),
    ...(entry ? [{ label: entry.name, href: catalogHref(category, entry) }] : []),
  ]
  return (
    <nav aria-label="Caminho da página">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
        {links.map(({ label, href }, index) => (
          <li key={href} className="flex items-center gap-2">
            {index > 0 && <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />}
            {index === links.length - 1
              ? <span aria-current="page" className="font-medium text-foreground">{label}</span>
              : <a className="rounded-sm underline-offset-4 hover:text-primary hover:underline" href={href}>{label}</a>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

function CatalogIndex() {
  const id = useId()
  const [query, setQuery] = useState('')
  const searchInput = useRef<HTMLInputElement>(null)
  const term = normalizeSearch(query)
  const groups = catalogCategories.map((category) => ({
    category,
    entries: category.entries.filter((entry) =>
      normalizeSearch(`${category.name} ${entry.name} ${entry.id} ${entry.description}`).includes(term),
    ),
  })).filter(({ entries }) => entries.length > 0)

  function clearSearch() {
    setQuery('')
    searchInput.current?.focus()
  }

  return (
    <div className="grid gap-7">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-xl">
          <h1 className="type-heading">Catálogo de componentes</h1>
          <p className="mt-2 text-muted-foreground">Abra uma categoria para ver os exemplos juntos ou escolha um componente para testar em sua própria página.</p>
        </div>
        <div role="search" aria-label="Buscar no catálogo" className="w-full sm:max-w-xs">
          <label className="sr-only" htmlFor={id}>Buscar componente ou padrão</label>
          <InputGroup>
            <InputGroupInput id={id} ref={searchInput} type="search" placeholder="Buscar componente ou padrão" value={query}
              className="[&::-webkit-search-cancel-button]:hidden" onChange={(event) => setQuery(event.target.value)} />
            <InputGroupAddon><Search aria-hidden="true" /></InputGroupAddon>
            {query && (
              <InputGroupAddon align="inline-end">
                <InputGroupButton size="icon-xs" aria-label="Limpar busca" onClick={clearSearch}><X aria-hidden="true" /></InputGroupButton>
              </InputGroupAddon>
            )}
          </InputGroup>
        </div>
      </div>

      {groups.length === 0 ? (
        <Card><CardContent>
          <ListFeedback state="no-results" title="Nenhum componente encontrado"
            description="Experimente outro termo ou limpe a busca para ver o catálogo completo." actionLabel="Mostrar todos"
            onAction={clearSearch} />
        </CardContent></Card>
      ) : (
        <div className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
          {groups.map(({ category, entries }) => {
            const { Icon, tone } = categoryAppearance[category.id]
            return (
              <Card key={category.id}>
                <CardHeader>
                  <CardTitle><h2 className="type-title">
                    <a className="rounded-sm underline-offset-4 hover:text-primary hover:underline" href={catalogHref(category)}>{category.name}</a>
                  </h2></CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                  <CardAction><span className={`section-icon section-icon-${tone}`}><Icon aria-hidden="true" /></span></CardAction>
                </CardHeader>
                <CardContent>
                  <ul aria-label={`Componentes de ${category.name}`} className="grid grid-cols-2 gap-1">
                    {entries.map((entry) => (
                      <li key={entry.id} className="min-w-0">
                        <a href={catalogHref(category, entry)} data-catalog-entry={entry.id}
                          className="flex min-h-9 items-center justify-between gap-2 rounded-md px-2 py-1 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground">
                          <span>{entry.name}</span><ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}

function Preview({ categoryId, entry }: { categoryId: CatalogCategoryId; entry: CatalogEntry }) {
  return (
    <Suspense fallback={<Skeleton role="status" aria-label={`Carregando ${entry.name}`} className="h-28 rounded-xl" />}>
      <div data-catalog-demo={entry.id}>{createElement(demoModules[categoryId], { entryId: entry.id })}</div>
    </Suspense>
  )
}

function CatalogCategoryPage({ category, entry }: { category: CatalogCategory; entry?: CatalogEntry }) {
  const navigation = (
    <nav aria-label="Nesta categoria" className="rounded-xl border bg-card p-3 lg:sticky lg:top-24">
      <ul className="flex flex-wrap gap-1 lg:grid">
        {category.entries.map((item) => (
          <li key={item.id}>
            <a href={entry ? catalogHref(category, item) : `#${item.id}`} aria-current={entry?.id === item.id ? 'page' : undefined}
              className="flex min-h-9 items-center rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-accent-foreground">{item.name}</a>
          </li>
        ))}
      </ul>
    </nav>
  )

  return (
    <div className="grid min-w-0 gap-6">
      <div>
        <h1 className="type-heading">{entry?.name ?? category.name}</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">{entry?.description ?? category.description}</p>
      </div>
      <div className={cn("grid min-w-0 items-start gap-6", entry ? "lg:grid-cols-[minmax(0,1fr)_13rem]" : "lg:grid-cols-[13rem_minmax(0,1fr)]")}>
        {!entry && navigation}
        {entry ? (
          <>
            <section aria-labelledby="preview-heading" className="min-w-0">
              <h2 id="preview-heading" className="sr-only">Demonstração</h2>
              <Preview categoryId={category.id} entry={entry} />
            </section>
            {navigation}
          </>
        ) : (
          <div className="flex min-w-0 flex-col gap-8">
            {category.entries.map((item) => (
              <section key={item.id} id={item.id} aria-labelledby={`${item.id}-heading`} className="flex min-w-0 scroll-mt-28 flex-col gap-3">
                <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                  <div className="max-w-xl">
                    <h2 id={`${item.id}-heading`} className="type-title">{item.name}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <a className={buttonVariants({ variant: 'ghost', size: 'sm' })} href={catalogHref(category, item)}
                    aria-label={`Abrir página de ${item.name}`}>Abrir página <ArrowRight data-icon="inline-end" aria-hidden="true" /></a>
                </div>
                <Preview categoryId={category.id} entry={item} />
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function CatalogPage({ path }: { path: string }) {
  const [, categoryId, entryId, extra] = path.split('/').filter(Boolean)
  const category = catalogCategories.find(({ id }) => id === categoryId)
  const entry = category?.entries.find(({ id }) => id === entryId)
  const missing = Boolean(extra || (categoryId && !category) || (entryId && !entry))
  const title = missing ? 'Página não encontrada' : entry?.name ?? category?.name ?? 'Catálogo de componentes'

  useEffect(() => {
    const previousTitle = document.title
    document.title = `${title} — Deck UI`
    return () => { document.title = previousTitle }
  }, [title])

  return (
    <div className="grid gap-6 pt-7 sm:gap-8 sm:pt-10">
      <Breadcrumbs category={category} entry={entry} />
      {missing ? (
        <div className="grid justify-items-start gap-4">
          <h1 className="type-heading">Página do catálogo não encontrada</h1>
          <a className={buttonVariants({ variant: 'outline' })} href={catalogRoot}>Voltar ao catálogo</a>
        </div>
      ) : category ? <CatalogCategoryPage key={path} category={category} entry={entry} /> : <CatalogIndex />}
    </div>
  )
}
