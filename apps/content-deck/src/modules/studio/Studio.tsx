import { useEffect, useRef, useState } from 'react'
import { Button } from '@deckjam/ui'
import { Alert, AlertDescription } from '@deckjam/ui/components/alert'
import { Input } from '@deckjam/ui/components/input'
import { Textarea } from '@deckjam/ui/components/textarea'
import { ConflictError, RevisionLimitError, listArtifacts, saveArtifact, type Artifact, type Draft } from './artifacts'

const fresh = (): Draft => ({ id: crypto.randomUUID(), title: '', content: '' })
const same = (draft: Draft, saved: Artifact | null) => !!saved && draft.title === saved.title && draft.content === saved.content

export function Studio() {
  const [items, setItems] = useState<Artifact[]>([])
  const [reading, setReading] = useState(true)
  const [readError, setReadError] = useState(false)
  const [draft, setDraft] = useState<Draft | null>(null)
  const [saved, setSaved] = useState<Artifact | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const busy = useRef(false)
  const readingInProgress = useRef(false)
  const dirty = draft !== null && !same(draft, saved)

  async function read() {
    if (readingInProgress.current) return
    readingInProgress.current = true
    setReading(true)
    try { setItems(await listArtifacts()); setReadError(false) }
    catch { setReadError(true) }
    finally { readingInProgress.current = false; setReading(false) }
  }
  useEffect(() => { void read() }, [])
  useEffect(() => {
    if (!dirty) return
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = '' }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])
  function switchTo(item: Artifact | null) {
    if (saving || (dirty && !window.confirm('Descartar as alterações não salvas desta peça?'))) return
    const next = item ? { id: item.id, title: item.title, content: item.content } : fresh()
    setDraft(next); setSaved(item); setError('')
  }
  async function save() {
    if (!draft || busy.current || readingInProgress.current || reading || readError) return
    busy.current = true
    setSaving(true); setError('')
    const submitted = { ...draft }
    try {
      const result = await saveArtifact(submitted, saved?.revision ?? null)
      setSaved(result)
      setItems(previous => [...previous.filter(item => item.id !== result.id), result])
    } catch (failure) {
      setError(failure instanceof ConflictError
        ? 'Esta peça foi alterada em outra aba. Seu texto continua nesta sessão. Para abrir a versão atual, atualize a lista e escolha a peça.'
        : failure instanceof RevisionLimitError
          ? 'Esta peça atingiu o limite de gravações. Seu texto continua nesta sessão e a versão salva não foi alterada.'
          : 'Não foi possível salvar. Seu texto continua nesta sessão; tente novamente.')
    } finally { busy.current = false; setSaving(false) }
  }
  return (
    <section className="studio-page">
      <h1>Studio</h1>
      <p className="surface-intro">Escreva e retome suas peças neste navegador.</p>
      {readError && (
        <Alert variant="destructive" className="operation-alert">
          <AlertDescription>Não foi possível ler as peças. Os dados existentes não foram alterados.</AlertDescription>
          <Button variant="outline" size="sm" disabled={reading} onClick={() => void read()}>
            Tentar leitura novamente
          </Button>
        </Alert>
      )}
      <div className="studio-layout">
        <section className="studio-list" aria-labelledby="studio-list-title" aria-busy={reading}>
          <div className="studio-list-header">
            <h2 id="studio-list-title">Suas peças</h2>
            <Button size="sm" disabled={reading || readError || saving} onClick={() => switchTo(null)}>
              Nova peça
            </Button>
          </div>
          {reading ? <p>Carregando peças…</p> : !readError && items.length === 0 && <p>Nenhuma peça salva ainda.</p>}
          {!readError && items.length > 0 && (
            <ul>
              {items.map(item => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="studio-piece"
                    aria-current={draft?.id === item.id ? 'true' : undefined}
                    disabled={saving}
                    onClick={() => switchTo(item)}
                  >
                    {item.title.trim() || 'Sem título'}
                  </button>
                </li>
              ))}
            </ul>
          )}
          {!readError && (
            <Button variant="outline" size="sm" disabled={reading || saving} onClick={() => void read()}>
              Atualizar lista
            </Button>
          )}
        </section>
        {draft ? (
          <div className="studio-editor">
            <label htmlFor="artifact-title">Título</label>
            <Input id="artifact-title" value={draft.title} onChange={event => setDraft({ ...draft, title: event.target.value })} />
            <label htmlFor="artifact-content">Conteúdo</label>
            <Textarea id="artifact-content" rows={15} value={draft.content} onChange={event => setDraft({ ...draft, content: event.target.value })} />
            <p className="hint">Nenhuma origem associada.</p>
            {error && (
              <Alert variant="destructive" className="operation-alert">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <div className="studio-actions">
              <Button disabled={saving || reading || readError || !dirty} onClick={() => void save()}>
                {saving ? 'Salvando…' : 'Salvar peça'}
              </Button>
              <span role="status">
                {saving ? 'Gravação em andamento.' : dirty ? 'Alterações não salvas.' : 'Peça salva neste navegador.'}
              </span>
            </div>
          </div>
        ) : <p className="studio-placeholder">Crie uma peça ou escolha uma peça salva para começar.</p>}
      </div>
    </section>
  )
}
