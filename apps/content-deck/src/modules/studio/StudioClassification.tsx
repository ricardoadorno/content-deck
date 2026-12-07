import { useRef, useState, type FormEvent } from 'react'
import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@deckjam/ui'
import { Alert, AlertDescription } from '@deckjam/ui/components/alert'
import { Input } from '@deckjam/ui/components/input'
import { ConflictError, saveClassification, type Classification } from './artifacts'

export type Catalog = { states: Classification[]; tags: Classification[] }
export type CatalogKind = keyof Catalog
type Action = { kind: CatalogKind; mode: 'create' | 'rename' }

type Props = {
  catalog: Catalog
  stateId: string
  tagIds: string[]
  disabled: boolean
  catalogRead: 'idle' | 'loading' | 'error'
  onStateChange: (stateId: string) => void
  onTagsChange: (tagIds: string[]) => void
  onCatalogChange: (kind: CatalogKind, entry: Classification) => void
  onReload: () => void
}

export function StudioClassification({
  catalog, stateId, tagIds, disabled, catalogRead, onStateChange, onTagsChange, onCatalogChange, onReload,
}: Props) {
  const [action, setAction] = useState<Action>({ kind: 'states', mode: 'create' })
  const [open, setOpen] = useState(false)
  const [target, setTarget] = useState<Classification | null>(null)
  const [name, setName] = useState('')
  const [saving, setSaving] = useState(false)
  const [failure, setFailure] = useState<'write' | 'conflict' | null>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const input = useRef<HTMLInputElement>(null)
  const savingRef = useRef(false)
  const newId = useRef('')

  function begin(next: Action, caller: HTMLElement) {
    trigger.current = caller
    newId.current = next.mode === 'create' ? crypto.randomUUID() : ''
    setAction(next)
    setTarget(null)
    setName('')
    setFailure(null)
    setOpen(true)
  }

  const label = action.kind === 'states' ? 'estado' : 'tag'
  const description = action.mode === 'create'
    ? `Informe um nome para adicionar ${action.kind === 'states' ? 'um estado' : 'uma tag'}.`
    : `Escolha ${action.kind === 'states' ? 'o estado' : 'a tag'} e informe o novo nome.`

  function selectTarget(item: Classification) {
    setTarget(item)
    setName(item.name)
    setFailure(null)
    requestAnimationFrame(() => input.current?.focus())
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (savingRef.current || disabled || !name.trim() || (action.mode === 'rename' && !target)) return
    savingRef.current = true
    setSaving(true)
    setFailure(null)
    try {
      const entry = await saveClassification(action.kind, { id: target?.id ?? newId.current, name: name.trim() }, target?.name ?? null)
      onCatalogChange(action.kind, entry)
      setOpen(false)
    } catch (error) {
      setFailure(error instanceof ConflictError ? 'conflict' : 'write')
    } finally {
      savingRef.current = false
      setSaving(false)
    }
  }

  function toggleTag(id: string) {
    onTagsChange(tagIds.includes(id) ? tagIds.filter(tagId => tagId !== id) : [...tagIds, id])
  }

  return (
    <aside className="studio-inspector" aria-labelledby="studio-inspector-title">
      <h2 id="studio-inspector-title">Classificação</h2>
      {catalogRead === 'loading' && <p className="hint" role="status">Atualizando classificação…</p>}
      {catalogRead === 'error' && (
        <Alert variant="destructive">
          <AlertDescription>Não foi possível atualizar a classificação.</AlertDescription>
          <Button type="button" size="sm" variant="outline" onClick={onReload}>Tentar ler classificação novamente</Button>
        </Alert>
      )}
      <fieldset className="studio-choices" disabled={disabled}>
        <legend>Estado</legend>
        <div className="studio-chip-list">
          {catalog.states.map(state => (
            <Button key={state.id} className="studio-chip" type="button" size="sm" variant={state.id === stateId ? 'secondary' : 'outline'}
              aria-pressed={state.id === stateId} onClick={() => onStateChange(state.id)}>{state.name}</Button>
          ))}
        </div>
        <div className="studio-toolbar">
          <Button type="button" size="sm" variant="ghost" onClick={event => begin({ kind: 'states', mode: 'create' }, event.currentTarget)}>Criar estado</Button>
          <Button type="button" size="sm" variant="ghost" disabled={!catalog.states.length}
            onClick={event => begin({ kind: 'states', mode: 'rename' }, event.currentTarget)}>Renomear estado</Button>
        </div>
      </fieldset>
      <fieldset className="studio-choices" disabled={disabled}>
        <legend>Tags</legend>
        {catalog.tags.length ? (
          <div className="studio-chip-list">
            {catalog.tags.map(tag => (
              <Button key={tag.id} className="studio-chip" type="button" size="sm" variant={tagIds.includes(tag.id) ? 'secondary' : 'outline'}
                aria-pressed={tagIds.includes(tag.id)} onClick={() => toggleTag(tag.id)}>{tag.name}</Button>
            ))}
          </div>
        ) : <p className="hint">Nenhuma tag criada.</p>}
        <div className="studio-toolbar">
          <Button type="button" size="sm" variant="ghost" onClick={event => begin({ kind: 'tags', mode: 'create' }, event.currentTarget)}>Criar tag</Button>
          <Button type="button" size="sm" variant="ghost" disabled={!catalog.tags.length}
            onClick={event => begin({ kind: 'tags', mode: 'rename' }, event.currentTarget)}>Renomear tag</Button>
        </div>
      </fieldset>
      <Dialog open={open} onOpenChange={next => { if (!savingRef.current) setOpen(next) }}>
        <DialogContent finalFocus={trigger} showCloseButton={!saving}>
          <DialogHeader>
            <DialogTitle>{action.mode === 'create' ? 'Criar' : 'Renomear'} {label}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>
          <form className="studio-catalog-form" onSubmit={event => void submit(event)}>
            {action.mode === 'rename' && (
              <fieldset className="studio-choices" disabled={saving}>
                <legend>{action.kind === 'states' ? 'Estado' : 'Tag'}</legend>
                <div className="studio-chip-list">
                  {catalog[action.kind].map(item => (
                    <Button key={item.id} className="studio-chip" type="button" size="sm" variant={target?.id === item.id ? 'secondary' : 'outline'}
                      aria-pressed={target?.id === item.id} onClick={() => selectTarget(item)}>{item.name}</Button>
                  ))}
                </div>
              </fieldset>
            )}
            <div className="control-group">
              <label htmlFor="studio-classification-name">Nome {action.kind === 'states' ? 'do estado' : 'da tag'}</label>
              <Input ref={input} id="studio-classification-name" value={name} disabled={saving || (action.mode === 'rename' && !target)}
                onChange={event => setName(event.target.value)} required />
            </div>
            {failure && (
              <Alert variant="destructive">
                <AlertDescription>{failure === 'conflict'
                  ? 'A classificação foi alterada em outra aba. Atualize as opções para continuar.'
                  : 'Não foi possível salvar. Seu nome continua neste formulário.'}</AlertDescription>
                {failure === 'conflict' && (
                  <Button type="button" size="sm" variant="outline"
                    onClick={() => { setOpen(false); onReload() }}>Atualizar classificação</Button>
                )}
              </Alert>
            )}
            <DialogFooter>
              <Button type="button" variant="outline" disabled={saving} onClick={() => setOpen(false)}>Cancelar</Button>
              <Button type="submit" disabled={saving || failure === 'conflict' || !name.trim() || (action.mode === 'rename' && !target)}>
                {saving ? 'Salvando…' : `Salvar ${label}`}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </aside>
  )
}
