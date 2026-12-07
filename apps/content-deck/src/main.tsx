import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { createRoot } from 'react-dom/client'
import { WorkspaceShell } from '@content-deck/ui'
import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@deckjam/ui'
import { Alert, AlertDescription } from '@deckjam/ui/components/alert'
import { Input } from '@deckjam/ui/components/input'
import { createPreferences, effectiveTheme, type Density, type Theme } from './modules/settings/preferences'
import { Studio } from './modules/studio/Studio'
import './style.css'

const areas = {
  workspace: { id: 'workspace', label: 'Workspace', icon: '▧' },
  studio: { id: 'studio', label: 'Studio', icon: '✎' },
  settings: { id: 'settings', label: 'Configurações', icon: '⚙' },
} as const

function App() {
  const settings = useRef(createPreferences(() => window.localStorage)).current
  const [state, setState] = useState(() => settings.read())
  const [name, setName] = useState(state.preferences.name)
  const [area, setArea] = useState<keyof typeof areas>('workspace')
  const [restoreOpen, setRestoreOpen] = useState(false)
  const [nameError, setNameError] = useState('')
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches)
  const { preferences } = state

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const update = () => setSystemDark(media.matches)
    media.addEventListener('change', update)
    update()
    return () => media.removeEventListener('change', update)
  }, [])
  const theme = effectiveTheme(preferences.theme, systemDark)
  useLayoutEffect(() => {
    const root = document.documentElement
    // The library's root theme also sets color-scheme for native controls.
    root.classList.toggle('dark', theme === 'dark')
    root.dataset.density = preferences.density
    document.title = `${preferences.name} · Content Deck`
  }, [theme, preferences.density, preferences.name])

  function saveName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim()) {
      setNameError('Informe um nome para o workspace.')
      return
    }
    setNameError('')
    const result = settings.save({ ...preferences, name })
    setName(result.preferences.name)
    setState(result)
  }

  function retryRead() {
    const next = settings.read()
    setName(next.preferences.name)
    setState(next)
  }

  function restorePreferences() {
    const next = settings.restore()
    setState(next)
    setName(next.preferences.name)
    setNameError('')
    setRestoreOpen(false)
  }

  const locked = state.status === 'read-error'

  return (
    <WorkspaceShell
      workspaceName={preferences.name}
      areaLabel={areas[area].label}
      areas={Object.values(areas)}
      currentArea={area}
      onSelectArea={setArea}
    >
      {state.status === 'read-error' && (
        <Alert variant="destructive" className="operation-alert">
          <AlertDescription>{state.error} Os dados existentes não foram alterados.</AlertDescription>
          <Button variant="outline" size="sm" onClick={retryRead}>Tentar leitura novamente</Button>
        </Alert>
      )}
      {state.status === 'unsaved' && (
        <Alert variant="destructive" className="operation-alert">
          <AlertDescription>{state.error}</AlertDescription>
          <Button variant="outline" size="sm" onClick={() => setState(settings.retry())}>Tentar salvar novamente</Button>
        </Alert>
      )}
      {area === 'workspace' && (
        <section className="welcome">
          <h1>Um lugar para <em>suas ideias.</em></h1>
          <p className="surface-intro">Bem-vindo ao {preferences.name}. Um espaço para explorar, organizar e dar forma ao que chama sua atenção.</p>
          <Button variant="outline" onClick={() => setArea('settings')}>Personalizar workspace</Button>
        </section>
      )}
      {area === 'settings' && (
        <section className="settings-page">
          <h1>Configurações</h1>
          <p className="surface-intro">Suas preferências ficam salvas neste navegador.</p>
          <div className="setting-section">
            <div>
              <h2>Identidade</h2>
              <p>Como seu workspace aparece para você.</p>
            </div>
            <form onSubmit={saveName} className="control-group">
              <label htmlFor="workspace-name">Nome do workspace</label>
              <div className="name-row">
                <Input
                  id="workspace-name"
                  value={name}
                  onChange={event => {
                    setName(event.target.value)
                    setNameError('')
                  }}
                  aria-invalid={!!nameError}
                  aria-describedby={nameError ? 'name-error' : undefined}
                  disabled={locked}
                />
                <Button type="submit" disabled={locked}>Salvar</Button>
              </div>
              {nameError && <p className="field-error" id="name-error" role="alert">{nameError}</p>}
            </form>
          </div>
          <div className="setting-section">
            <h2>Aparência</h2>
            <div className="control-group">
              <label htmlFor="theme">Tema</label>
              <select
                id="theme"
                aria-describedby="system-theme-hint"
                value={preferences.theme}
                disabled={locked}
                onChange={event => setState(settings.save({ ...preferences, theme: event.target.value as Theme }))}
              >
                <option value="system">Usar configuração do sistema</option>
                <option value="light">Claro</option>
                <option value="dark">Escuro</option>
              </select>
              <p className="hint" id="system-theme-hint">O tema do sistema acompanha seu dispositivo.</p>
            </div>
          </div>
          <div className="setting-section">
            <h2>Densidade</h2>
            <div className="control-group">
              <label htmlFor="density">Espaçamento</label>
              <select
                id="density"
                value={preferences.density}
                disabled={locked}
                onChange={event => setState(settings.save({ ...preferences, density: event.target.value as Density }))}
              >
                <option value="comfortable">Confortável</option>
                <option value="compact">Compacto</option>
              </select>
            </div>
          </div>
          <div className="setting-section">
            <div>
              <h2>Restaurar padrões</h2>
              <p>Redefine o nome, o tema e a densidade do workspace.</p>
            </div>
            <div>
              <Dialog open={restoreOpen} onOpenChange={setRestoreOpen}>
                <DialogTrigger render={<Button variant="outline" disabled={locked} />}>Restaurar preferências</DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Restaurar preferências?</DialogTitle>
                    <DialogDescription>O nome, o tema e a densidade voltarão aos padrões. Outros dados do workspace não serão alterados.</DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setRestoreOpen(false)}>Cancelar</Button>
                    <Button onClick={restorePreferences}>Restaurar padrões</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
          <div aria-live="polite" className="save-status">
            {state.status === 'saved' && 'Preferências salvas neste navegador.'}
          </div>
        </section>
      )}
      <div hidden={area !== 'studio'}><Studio /></div>
    </WorkspaceShell>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
