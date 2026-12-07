import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useBlocker } from '@tanstack/react-router'
import { Button } from '@deckjam/ui'
import { Alert, AlertDescription } from '@deckjam/ui/components/alert'
import { Input } from '@deckjam/ui/components/input'
import { Textarea } from '@deckjam/ui/components/textarea'
import {
  ConflictError, DRAFT_STATE_ID, RevisionLimitError, listArtifacts, listClassification, saveArtifact,
  type Artifact, type Classification, type Draft,
} from './artifacts'
import { StudioClassification, type Catalog, type CatalogKind } from './StudioClassification'
import { StudioEditor } from './StudioEditor'
import { StudioView } from './StudioViews'
import './studio.css'

type Failure = 'conflict' | 'limit' | 'write'
type DraftSession = {
  draft: Draft
  confirmed: Artifact | null
  writing: boolean
  failure: Failure | null
}
type Origin = { control: HTMLElement; fallback: string }
type StudioProps = {
  active: boolean
  artifactId?: string
  onOpen: (artifactId: string) => Promise<void>
  onReturn: () => Promise<void>
  onSessionChange: (artifactId: string | undefined) => void
}

const SAVE_DELAY = 300
const fresh = (): Draft => ({
  id: crypto.randomUUID(), title: '', content: '', stateId: DRAFT_STATE_ID, tagIds: [],
})

function changed({ draft, confirmed }: DraftSession) {
  return !confirmed || draft.title !== confirmed.title || draft.content !== confirmed.content
    || draft.stateId !== confirmed.stateId
    || draft.tagIds.length !== confirmed.tagIds.length || draft.tagIds.some(tag => !confirmed.tagIds.includes(tag))
    || (draft.body !== confirmed.body && JSON.stringify(draft.body) !== JSON.stringify(confirmed.body))
}

function newestFirst(a: Artifact, b: Artifact) {
  if (a.updatedAt !== b.updatedAt) {
    if (a.updatedAt === undefined) return 1
    if (b.updatedAt === undefined) return -1
    return b.updatedAt - a.updatedAt
  }
  return a.id.localeCompare(b.id)
}

function draftFrom({ id, title, content, stateId, tagIds, body }: Artifact): Draft {
  return { id, title, content, stateId, tagIds, ...(body ? { body } : {}) }
}

function StudioFailure({ session, retry, disabled }: { session: DraftSession; retry: () => void; disabled: boolean }) {
  const [copiedText, setCopiedText] = useState<string | null>(null)
  const [showCopy, setShowCopy] = useState(false)
  const copyField = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    if (showCopy) {
      copyField.current?.focus()
      copyField.current?.select()
    }
  }, [showCopy])

  async function copy() {
    const text = session.draft.content
    try {
      await navigator.clipboard.writeText(text)
      setCopiedText(text)
    } catch {
      setShowCopy(true)
      copyField.current?.focus()
      copyField.current?.select()
    }
  }

  if (!session.failure) return null
  const message = session.failure === 'conflict'
    ? 'Esta peça foi alterada em outra aba. Seu texto continua nesta sessão.'
    : session.failure === 'limit'
      ? 'Esta peça atingiu o limite de revisões. Seu texto continua nesta sessão.'
      : session.confirmed
        ? 'Não foi possível salvar. Seu texto continua nesta sessão.'
        : 'Não foi possível criar a peça. Seu texto continua nesta sessão.'
  return (
    <div className="studio-save-recovery">
      <Alert variant="destructive" className="operation-alert">
        <AlertDescription>{message}</AlertDescription>
        {session.failure === 'write' && (
          <Button type="button" variant="outline" size="sm" disabled={disabled} onClick={retry}>Tentar salvar novamente</Button>
        )}
        {session.failure !== 'write' && (
          <Button type="button" variant="outline" size="sm" onClick={() => void copy()}>Copiar texto</Button>
        )}
      </Alert>
      {copiedText !== null && copiedText === session.draft.content && <p role="status" className="hint">Texto copiado.</p>}
      {showCopy && <Textarea ref={copyField} aria-label="Texto para copiar" value={session.draft.content} readOnly />}
    </div>
  )
}

export function Studio({ active, artifactId, onOpen, onReturn, onSessionChange }: StudioProps) {
  const [items, setItems] = useState<Artifact[]>([])
  const [catalog, setCatalog] = useState<Catalog>({ states: [], tags: [] })
  const [readState, setReadState] = useState<'loading' | 'ready' | 'error'>('loading')
  const [catalogRead, setCatalogRead] = useState<'idle' | 'loading' | 'error'>('idle')
  const [session, setSession] = useState<DraftSession | null>(null)
  const [waitingToReturn, setWaitingToReturn] = useState(false)
  const current = useRef<DraftSession | null>(null)
  const pendingCreation = useRef<Draft | null>(null)
  const writeInFlight = useRef<Promise<void> | null>(null)
  const reading = useRef(false)
  const readingCatalog = useRef(false)
  const catalogReadVersion = useRef(0)
  const hasOpened = useRef(false)
  const origin = useRef<Origin | null>(null)
  const restoreFocus = useRef(false)
  const titleInput = useRef<HTMLInputElement>(null)
  const newButton = useRef<HTMLButtonElement>(null)
  const dashboardHeading = useRef<HTMLHeadingElement>(null)
  const dirty = session !== null && changed(session)
  const unconfirmed = dirty || !!session?.writing
  const editorSession = (!active || session?.draft.id === artifactId) ? session : null

  function commit(next: DraftSession | null) {
    if (current.current?.draft.id !== next?.draft.id) onSessionChange(next?.draft.id)
    current.current = next
    setSession(next)
  }

  useBlocker({
    enableBeforeUnload: false,
    shouldBlockFn: async ({ next }) => {
      const leaving = current.current
      if (!leaving) return false
      if (next.routeId !== '/studio' && next.routeId !== '/studio/$artifactId') return false
      if (next.routeId === '/studio/$artifactId' && next.params.artifactId === leaving.draft.id) return false
      if (writeInFlight.current) await writeInFlight.current
      const draft = current.current
      if (draft?.draft.id !== leaving.draft.id || !changed(draft)) return false
      return !window.confirm('Descartar as alterações não salvas desta peça?')
    },
  })

  async function read() {
    if (reading.current) return
    reading.current = true
    const catalogVersion = ++catalogReadVersion.current
    setReadState('loading')
    try {
      const [pieces, classification] = await Promise.all([listArtifacts(), listClassification()])
      setItems(pieces)
      if (catalogVersion === catalogReadVersion.current) {
        setCatalog(classification)
        setCatalogRead('idle')
      }
      setReadState('ready')
    } catch {
      setReadState('error')
    } finally {
      reading.current = false
    }
  }

  async function reloadCatalog() {
    if (readingCatalog.current || reading.current) return
    readingCatalog.current = true
    const version = ++catalogReadVersion.current
    setCatalogRead('loading')
    try {
      const classification = await listClassification()
      if (version === catalogReadVersion.current) {
        setCatalog(classification)
        setCatalogRead('idle')
      }
    } catch {
      if (version === catalogReadVersion.current) setCatalogRead('error')
    } finally {
      readingCatalog.current = false
    }
  }

  useEffect(() => {
    if (active && !hasOpened.current) {
      hasOpened.current = true
      void read()
    }
  }, [active])

  useEffect(() => {
    if (!unconfirmed) return
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [unconfirmed])

  useLayoutEffect(() => {
    if (!active) return
    if (editorSession?.draft.id) titleInput.current?.focus()
    else if (artifactId === undefined && restoreFocus.current) {
      if (origin.current?.control.isConnected && origin.current.control.getClientRects().length) {
        origin.current.control.focus()
      } else if (origin.current) {
        document.getElementById(origin.current.fallback)?.focus()
      } else if (newButton.current && !newButton.current.disabled) {
        newButton.current.focus()
      } else {
        dashboardHeading.current?.focus()
      }
      restoreFocus.current = false
    }
  }, [active, artifactId, editorSession?.draft.id, session?.draft.id])

  function persist() {
    const initial = current.current
    if (!initial || initial.writing || !changed(initial) || readState !== 'ready' || reading.current) return
    if (initial.failure && initial.failure !== 'write') return

    const write = writeDraft(initial)
    writeInFlight.current = write
    void write.then(() => {
      if (writeInFlight.current === write) writeInFlight.current = null
    })
  }

  async function writeDraft(initial: DraftSession) {
    const submitted = initial.draft
    commit({ ...initial, writing: true, failure: null })
    try {
      const result = await saveArtifact(submitted, initial.confirmed?.revision ?? null)
      setItems(previous => [...previous.filter(item => item.id !== result.id), result])
      const latest = current.current
      if (latest?.draft.id === result.id) commit({ ...latest, confirmed: result, writing: false })
    } catch (error) {
      const latest = current.current
      if (latest?.draft.id === submitted.id) {
        const failure = error instanceof ConflictError ? 'conflict' : error instanceof RevisionLimitError ? 'limit' : 'write'
        commit({ ...latest, writing: false, failure: failure !== 'conflict' && !changed(latest) ? null : failure })
        setWaitingToReturn(false)
      }
    }
  }

  useEffect(() => {
    if (!dirty || session.writing || session.failure || readState !== 'ready') return
    const timer = window.setTimeout(() => void persist(), SAVE_DELAY)
    return () => window.clearTimeout(timer)
  }, [dirty, session, readState])

  useLayoutEffect(() => {
    if (!active) {
      pendingCreation.current = null
      return
    }
    const previous = current.current
    if (previous?.draft.id === artifactId) return
    if (previous) {
      restoreFocus.current = artifactId === undefined
      setWaitingToReturn(false)
      commit(null)
      if (previous.failure === 'conflict') {
        void read()
        return
      }
    }
    if (artifactId === undefined || readState !== 'ready') return
    if (pendingCreation.current?.id === artifactId) {
      const pending = pendingCreation.current
      pendingCreation.current = null
      commit({ draft: pending, confirmed: null, writing: false, failure: null })
      void persist()
      return
    }
    pendingCreation.current = null
    const item = items.find(piece => piece.id === artifactId)
    if (item) commit({ draft: draftFrom(item), confirmed: item, writing: false, failure: null })
  }, [active, artifactId, items, readState])

  function create() {
    if (current.current || pendingCreation.current || readState !== 'ready' || reading.current) return
    origin.current = null
    const pending = fresh()
    pendingCreation.current = pending
    void onOpen(pending.id).catch(() => {
      if (pendingCreation.current?.id === pending.id) pendingCreation.current = null
    })
  }

  function open(item: Artifact, control: HTMLElement, fallback: string) {
    if (current.current || readState !== 'ready' || reading.current) return
    origin.current = { control, fallback }
    void onOpen(item.id)
  }

  function update(change: Partial<Draft>) {
    const latest = current.current
    if (!latest) return
    setWaitingToReturn(false)
    const next = { ...latest, draft: { ...latest.draft, ...change } }
    if (next.failure && next.failure !== 'conflict' && !changed(next)) next.failure = null
    commit(next)
  }

  function catalogChange(kind: CatalogKind, entry: Classification) {
    setCatalog(previous => {
      const original = previous[kind]
      const next = original.some(item => item.id === entry.id)
        ? original.map(item => item.id === entry.id ? entry : item)
        : [...original, entry]
      return { ...previous, [kind]: next }
    })
  }

  function back() {
    const latest = current.current
    if (!latest) {
      origin.current = null
      restoreFocus.current = true
    }
    if (latest && (latest.writing || (changed(latest) && !latest.failure && readState === 'ready'))) {
      setWaitingToReturn(true)
      if (!latest.writing) void persist()
      return
    }
    void onReturn()
  }

  useEffect(() => {
    if (waitingToReturn && active && !dirty && !session?.writing) {
      setWaitingToReturn(false)
      void onReturn()
    }
  }, [waitingToReturn, active, dirty, session?.writing])

  const sortedItems = [...items].sort(newestFirst)
  return (
    <section className="studio-page">
      {readState === 'error' && (
        <Alert variant="destructive" className="operation-alert">
          <AlertDescription>Não foi possível ler as peças. Os dados existentes não foram alterados.</AlertDescription>
          <Button type="button" variant="outline" size="sm" onClick={() => { dashboardHeading.current?.focus(); void read() }}>
            Tentar leitura novamente
          </Button>
        </Alert>
      )}
      <div hidden={artifactId !== undefined}>
        <header className="studio-dashboard-header">
          <h1 ref={dashboardHeading} tabIndex={-1}>Studio</h1>
          <div className="studio-toolbar">
            {readState !== 'error' && (
              <Button type="button" variant="outline" disabled={readState === 'loading'} onClick={() => void read()}>Atualizar lista</Button>
            )}
            <Button ref={newButton} type="button" disabled={readState !== 'ready'} onClick={create}>Nova peça</Button>
          </div>
        </header>
        {readState === 'loading' && <p role="status" className="sr-only">Carregando peças…</p>}
        {(active || hasOpened.current) && (
          <div className="studio-dashboard">
            <StudioView id="drafts" items={sortedItems} states={catalog.states} tags={catalog.tags} readState={readState} onOpen={open} />
            <StudioView id="review" items={sortedItems} states={catalog.states} tags={catalog.tags} readState={readState} onOpen={open} />
            <StudioView id="all" items={sortedItems} states={catalog.states} tags={catalog.tags} readState={readState} onOpen={open} />
          </div>
        )}
      </div>
      {artifactId !== undefined && !editorSession && (
        <div className="studio-editor-page">
          <header className="studio-editor-header">
            <Button type="button" variant="ghost" onClick={back}>Voltar ao Studio</Button>
          </header>
          {readState === 'ready' && <h1>Peça não encontrada</h1>}
          {readState === 'loading' && <p role="status">Carregando peça…</p>}
        </div>
      )}
      {editorSession && (
        <div className="studio-editor-page">
          <h1 className="sr-only">Editar peça</h1>
          <header className="studio-editor-header">
            <Button type="button" variant="ghost" onClick={back}>Voltar ao Studio</Button>
          </header>
          <div className="studio-editor-grid">
            <section className="studio-writing" aria-label="Área de escrita">
              <label htmlFor="studio-title" className="sr-only">Título</label>
              <Input ref={titleInput} id="studio-title" className="studio-title-field" value={editorSession.draft.title}
                onChange={event => update({ title: event.target.value })} placeholder="Sem título" />
              <StudioEditor key={editorSession.draft.id} content={editorSession.draft.content} body={editorSession.draft.body}
                onChange={(content, body) => update({ content, body })} />
              <div className="studio-save-status" role="status">
                {editorSession.writing ? 'Salvando…'
                  : editorSession.failure === 'conflict' ? 'Conflito de gravação'
                    : editorSession.failure ? 'Alterações não salvas'
                      : dirty ? 'Alterações pendentes' : 'Salvo'}
              </div>
              {waitingToReturn && <p className="hint">Voltando ao Studio após salvar…</p>}
              <StudioFailure session={editorSession} retry={() => { titleInput.current?.focus(); void persist() }} disabled={readState !== 'ready'} />
            </section>
            <StudioClassification catalog={catalog} stateId={editorSession.draft.stateId} tagIds={editorSession.draft.tagIds}
              disabled={readState !== 'ready' || catalogRead !== 'idle'} catalogRead={catalogRead}
              onStateChange={stateId => update({ stateId })} onTagsChange={tagIds => update({ tagIds })}
              onCatalogChange={catalogChange} onReload={() => void reloadCatalog()} />
          </div>
        </div>
      )}
    </section>
  )
}
