import { lazy, Suspense, useEffect, useState } from 'react'
import { ArrowRight, ArrowUp, ArrowUpRight, Box, Layers3, Moon, Sun } from 'lucide-react'
import { BrandMark } from '#components/brand/brand-mark'
import { ComponentShowcase } from '#components/catalog/component-showcase'
import { Foundations } from '#components/catalog/foundations'
import { catalogRoot } from './components/catalog/pages/catalog-registry'
import { ListFeedback } from '#components/patterns/list-feedback'
import { PageHeader } from '#components/patterns/page-header'
import { Button, buttonVariants } from '#components/ui/button'
import { ProjectWorkspace } from '#features/projects/project-workspace'
import { applyTheme } from '#lib/theme'
import type { Theme } from '#lib/theme'

const CatalogPage = lazy(() => import('#components/catalog/pages/catalog-page'))
const AppearanceLab = lazy(() => import('#features/appearance-lab/appearance-lab'))
const labPath = '/laboratorio'

const sections = [
  { id: 'playground', name: 'Projetos' },
  { id: 'fundamentos', name: 'Fundamentos' },
  { id: 'componentes', name: 'Catálogo', path: catalogRoot },
  { id: 'laboratorio', name: 'Laboratório', path: labPath },
] as const

const themeStorageKey = 'deckjam-ui-theme'
const previousThemeStorageKey = 'human-infrastructure-theme'

export function App() {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem(themeStorageKey) ?? localStorage.getItem(previousThemeStorageKey)) === 'dark' ? 'dark' : 'light')

  useEffect(() => {
    applyTheme(theme)
    localStorage.setItem(themeStorageKey, theme)
  }, [theme])

  return <WorkspaceLayout theme={theme} onThemeChange={setTheme} />
}

export function WorkspaceLayout({ theme, onThemeChange, path = window.location.pathname }: {
  theme: Theme
  onThemeChange: (theme: Theme) => void
  path?: string
}) {
  const [section, setSection] = useState(() => window.location.hash.slice(1))
  const isCatalog = path === catalogRoot || path.startsWith(catalogRoot + '/')
  const isLab = path === labPath || path === labPath + '/'
  const currentPage = isCatalog ? 'componentes' : isLab ? 'laboratorio' : null
  const activeSection = section === '' || section === 'inicio' ? 'playground' : section

  useEffect(() => {
    function syncHash() {
      setSection(window.location.hash.slice(1))
    }
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  return (
    <div id="inicio">
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <header className="site-header">
        <div className="site-shell header-content">
          <a className="site-brand" href={currentPage ? '/' : '#inicio'}>
            <BrandMark />
            <span>Deck UI</span>
          </a>
          <nav className="site-navigation" aria-label="Principal">
            {sections.map((item) => {
              const { id, name } = item
              const href = 'path' in item ? item.path : `${currentPage ? '/' : ''}#${id}`
              const current = currentPage ? (currentPage === id ? 'page' : undefined) : (activeSection === id ? 'location' : undefined)
              return <a key={id} href={href} aria-current={current}>{name}</a>
            })}
          </nav>
          <Button variant="outline" size="icon" aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            onClick={() => onThemeChange(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
          </Button>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1} className="site-shell">
        {isCatalog ? (
          <Suspense fallback={<ListFeedback state="loading" title="Carregando catálogo" />}><CatalogPage path={path} /></Suspense>
        ) : isLab ? (
          <Suspense fallback={<ListFeedback state="loading" title="Carregando laboratório" />}><AppearanceLab persist /></Suspense>
        ) : (
          <>
            <div className="workspace-layout">
              <div className="workspace-main">
                <div className="workspace-intro">
                  <h1 className="type-display">Workspace</h1>
                  <p>Explore o sistema visual do DeckJam e teste seus padrões com projetos de demonstração.</p>
                </div>
                <ProjectWorkspace id="playground" />
              </div>

              <aside className="workspace-reference" aria-labelledby="atlas-title">
                <div className="atlas-cover">
                  <h2 id="atlas-title">Atlas of<br />Choices</h2>
                  <p>Linguagem visual do DeckJam</p>
                  <div className="atlas-art" aria-hidden="true">
                    <span className="atlas-path atlas-path-indigo" />
                    <span className="atlas-path atlas-path-jade" />
                    <span className="atlas-node atlas-node-indigo" />
                    <span className="atlas-node atlas-node-jade" />
                    <span className="atlas-junction" />
                  </div>
                </div>
                <nav aria-label="Referências do sistema" className="workspace-resources">
                  <a href="#fundamentos">
                    <span className="section-icon section-icon-indigo"><Layers3 aria-hidden="true" /></span>
                    <span>Explorar fundamentos</span><ArrowRight aria-hidden="true" />
                  </a>
                  <a href={catalogRoot}>
                    <span className="section-icon section-icon-jade"><Box aria-hidden="true" /></span>
                    <span>Abrir catálogo</span><ArrowUpRight aria-hidden="true" />
                  </a>
                </nav>
              </aside>
            </div>

            <section className="catalog-section" id="fundamentos" aria-labelledby="foundations-title">
              <PageHeader id="foundations-title" title="Fundamentos" description="As decisões de cor, tipografia e forma que sustentam a interface." />
              <Foundations />
            </section>

            <section className="catalog-section" id="componentes" aria-labelledby="components-title">
              <PageHeader id="components-title" title="Componentes" description="Uma amostra dos controles e estados disponíveis no sistema."
                actions={<a href={catalogRoot} className={buttonVariants({ variant: 'outline' })}>Abrir catálogo completo <ArrowRight data-icon="inline-end" aria-hidden="true" /></a>} />
              <ComponentShowcase />
            </section>
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="site-shell footer-content">
          <span className="text-sm text-muted-foreground">Deck UI</span>
          <a className={buttonVariants({ variant: 'ghost' })} href={currentPage ? '/' : '#inicio'}>Voltar ao início <ArrowUp data-icon="inline-end" aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  )
}
