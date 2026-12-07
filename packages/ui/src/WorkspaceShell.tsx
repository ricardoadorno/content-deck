import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Button } from '@deckjam/ui'

const wideViewport = '(min-width: 701px)'

type WorkspaceShellProps<Area extends string> = {
  workspaceName: string
  areaLabel: string
  areas: readonly { id: Area; label: string; icon?: ReactNode }[]
  currentArea: Area
  onSelectArea: (area: Area) => void
  headerActions?: ReactNode
  children: ReactNode
}

export function WorkspaceShell<Area extends string>({
  workspaceName,
  areaLabel,
  areas,
  currentArea,
  onSelectArea,
  headerActions,
  children,
}: WorkspaceShellProps<Area>) {
  const navigationId = useId()
  const toggle = useRef<HTMLButtonElement>(null)
  const sidebar = useRef<HTMLElement>(null)
  const main = useRef<HTMLElement>(null)
  const previousArea = useRef(currentArea)
  const focusMain = useRef(false)
  const [open, setOpen] = useState(() => window.matchMedia(wideViewport).matches)

  useEffect(() => {
    const media = window.matchMedia(wideViewport)
    function update() {
      if (!media.matches && sidebar.current?.contains(document.activeElement)) {
        toggle.current?.focus()
      }
      setOpen(media.matches)
    }
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useLayoutEffect(() => {
    if (previousArea.current !== currentArea) {
      previousArea.current = currentArea
      if (!window.matchMedia(wideViewport).matches) focusMain.current = true
    }
    if (!focusMain.current) return

    if (open) {
      setOpen(false)
    } else {
      focusMain.current = false
      main.current?.focus()
    }
  }, [currentArea, open])

  function select(area: Area) {
    onSelectArea(area)
    if (!window.matchMedia(wideViewport).matches) {
      focusMain.current = true
      setOpen(false)
    }
  }

  return (
    <div className="workspace-shell" data-navigation-open={open}>
      <header className="workspace-shell-header">
        <Button
          ref={toggle}
          variant="ghost"
          size="sm"
          aria-label={open ? 'Fechar navegação' : 'Abrir navegação'}
          aria-expanded={open}
          aria-controls={navigationId}
          onClick={() => {
            if (open) toggle.current?.focus()
            setOpen(!open)
          }}
        >
          <span aria-hidden="true" className="workspace-shell-toggle-icon" />
        </Button>
        <span className="workspace-shell-area-label">{areaLabel}</span>
        {headerActions && <div className="workspace-shell-header-actions">{headerActions}</div>}
      </header>
      <aside id={navigationId} ref={sidebar} className="workspace-shell-sidebar" hidden={!open}>
        <div className="workspace-shell-brand">
          <span className="workspace-shell-brand-mark" aria-hidden="true">C</span>
          <span className="workspace-shell-name" title={workspaceName}>{workspaceName}</span>
        </div>
        <nav aria-label="Áreas disponíveis">
          {areas.map(area => (
            <button
              key={area.id}
              type="button"
              className="workspace-shell-item"
              aria-current={area.id === currentArea ? 'page' : undefined}
              onClick={() => select(area.id)}
            >
              {area.icon && <span aria-hidden="true">{area.icon}</span>}
              {area.label}
            </button>
          ))}
        </nav>
      </aside>
      <main ref={main} className="workspace-shell-main" tabIndex={-1}>{children}</main>
    </div>
  )
}
