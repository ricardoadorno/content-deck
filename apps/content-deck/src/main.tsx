import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@deckjam/ui'
import { Input } from '@deckjam/ui/components/input'
import { createPreferences, effectiveTheme, type Density, type Theme } from './modules/settings/preferences'
import { Studio } from './modules/studio/Studio'
import './style.css'

function App() {
  const settings = useRef(createPreferences(() => window.localStorage)).current
  const [state, setState] = useState(() => settings.read())
  const [name, setName] = useState(state.preferences.name)
  const [area, setArea] = useState<'workspace' | 'settings' | 'studio'>('workspace')
  const [menuOpen, setMenuOpen] = useState(() => window.matchMedia('(min-width: 701px)').matches)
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
  useEffect(() => {
    document.documentElement.classList.toggle('dark', effectiveTheme(preferences.theme, systemDark) === 'dark')
    document.documentElement.dataset.density = preferences.density
    document.title = `${preferences.name} · Content Deck`
  }, [preferences, systemDark])

  function saveName(event: React.FormEvent) {
    event.preventDefault()
    if (!name.trim()) { setNameError('Informe um nome para o workspace.'); return }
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
  function navigate(next: 'workspace' | 'settings' | 'studio') { setArea(next); if (window.matchMedia('(max-width: 700px)').matches) setMenuOpen(false) }
  const locked = state.status === 'read-error'

  return <div className="app-shell">
    <aside id="sidebar" className={`sidebar ${menuOpen ? 'is-open' : ''}`} aria-label="Navegação principal">
      <div className="brand"><span className="brand-mark" aria-hidden="true">C</span><span className="brand-name">{preferences.name}</span></div>
      <p className="sidebar-label">WORKSPACE</p>
      <nav aria-label="Áreas disponíveis">
        <button className={`nav-item ${area === 'workspace' ? 'active' : ''}`} aria-current={area === 'workspace' ? 'page' : undefined} onClick={() => navigate('workspace')}><span aria-hidden="true">▧</span> Workspace</button>
        <button className={`nav-item ${area === 'studio' ? 'active' : ''}`} aria-current={area === 'studio' ? 'page' : undefined} onClick={() => navigate('studio')}><span aria-hidden="true">✎</span> Studio</button>
        <button className={`nav-item ${area === 'settings' ? 'active' : ''}`} aria-current={area === 'settings' ? 'page' : undefined} onClick={() => navigate('settings')}><span aria-hidden="true">⚙</span> Configurações</button>
      </nav>
      <div className="sidebar-bottom">Seu espaço, no seu ritmo.</div>
    </aside>
    <div className="main-column">
      <header className="topbar"><Button className="menu-toggle" variant="ghost" size="sm" aria-label={menuOpen ? 'Fechar navegação' : 'Abrir navegação'} aria-expanded={menuOpen} aria-controls="sidebar" onClick={() => setMenuOpen(!menuOpen)}>☰</Button><span>{area === 'workspace' ? 'Workspace' : area === 'studio' ? 'Studio' : 'Configurações'}</span><span className="topbar-end">CONTENT DECK</span></header>
      <main id="main-content" className="main-content">
        {state.status === 'read-error' && <div className="notice error" role="alert"><p>{state.error} Os dados existentes não foram alterados.</p><Button variant="outline" size="sm" onClick={retryRead}>Tentar leitura novamente</Button></div>}
        {state.status === 'unsaved' && <div className="notice error" role="alert"><p>{state.error}</p><Button variant="outline" size="sm" onClick={() => setState(settings.retry())}>Tentar salvar novamente</Button></div>}
        {area === 'workspace' && <section className="welcome">
          <div className="eyebrow"><span className="eyebrow-dot"/> SEU ESPAÇO DE TRABALHO</div>
          <h1>Um lugar para<br/><em>suas ideias.</em></h1>
          <p className="lead">Bem-vindo ao {preferences.name}. Um espaço para explorar, organizar e dar forma ao que chama sua atenção.</p>
          <Button variant="outline" onClick={() => navigate('settings')}>Personalizar workspace <span aria-hidden="true">↗</span></Button>
          <div className="welcome-rule"><span>CONTENT DECK</span><span>COMECE POR AQUI</span></div>
        </section>}
        {area === 'settings' && <section className="settings-page">
          <div className="eyebrow"><span className="eyebrow-dot"/> SEU WORKSPACE</div>
          <h1>Configurações</h1>
          <p className="settings-intro">Ajuste seu espaço para trabalhar do seu jeito. Suas preferências ficam salvas neste navegador.</p>
          <div className="setting-section"><div><h2>Identidade</h2><p>Como seu workspace aparece para você.</p></div><form onSubmit={saveName} className="control-group"><label htmlFor="workspace-name">Nome do workspace</label><div className="name-row"><Input id="workspace-name" value={name} onChange={event => { setName(event.target.value); setNameError('') }} aria-invalid={!!nameError} aria-describedby={nameError ? 'name-error' : undefined} disabled={locked}/><Button type="submit" disabled={locked}>Salvar</Button></div>{nameError && <p className="field-error" id="name-error" role="alert">{nameError}</p>}</form></div>
          <div className="setting-section"><div><h2>Aparência</h2><p>Escolha como o Content Deck aparece.</p></div><div className="control-group"><label htmlFor="theme">Tema</label><select id="theme" value={preferences.theme} disabled={locked} onChange={event => setState(settings.save({ ...preferences, theme: event.target.value as Theme }))}><option value="system">Usar configuração do sistema</option><option value="light">Claro</option><option value="dark">Escuro</option></select><span className="hint">O tema do sistema acompanha seu dispositivo.</span></div></div>
          <div className="setting-section"><div><h2>Densidade</h2><p>Defina o espaçamento da interface.</p></div><div className="control-group"><label htmlFor="density">Espaçamento</label><select id="density" value={preferences.density} disabled={locked} onChange={event => setState(settings.save({ ...preferences, density: event.target.value as Density }))}><option value="comfortable">Confortável</option><option value="compact">Compacto</option></select></div></div>
          <div className="setting-section last"><div><h2>Restaurar padrões</h2><p>Volte às preferências originais do workspace.</p></div><div><Dialog open={restoreOpen} onOpenChange={setRestoreOpen}><DialogTrigger render={<Button variant="outline" disabled={locked} />}>Restaurar preferências</DialogTrigger><DialogContent><DialogHeader><DialogTitle>Restaurar preferências?</DialogTitle><DialogDescription>O nome, o tema e a densidade voltarão aos padrões. Outros dados do workspace não serão alterados.</DialogDescription></DialogHeader><DialogFooter><Button variant="outline" onClick={() => setRestoreOpen(false)}>Cancelar</Button><Button onClick={() => { const next = settings.restore(); setState(next); setName(next.preferences.name); setNameError(''); setRestoreOpen(false) }}>Restaurar padrões</Button></DialogFooter></DialogContent></Dialog></div></div>
          <div aria-live="polite" className="save-status">{state.status === 'saved' ? 'Preferências salvas neste navegador.' : state.status === 'ready' ? 'Preferências neste navegador.' : ''}</div>
        </section>}
        <div hidden={area !== 'studio'}><Studio /></div>
      </main>
    </div>
  </div>
}

createRoot(document.getElementById('root')!).render(<App />)
