import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@deckjam/ui'
import { Alert, AlertDescription } from '@deckjam/ui/components/alert'
import { Input } from '@deckjam/ui/components/input'
import { EditorialStandardFields, type StandardCatalogField, type StandardCatalogs, type StandardEditorialField } from '../editorial-schema/EditorialStandardFields'
import { ConflictError, saveStandardCatalogEntry, type Draft } from './artifacts'

type Props = {
  draft: Draft
  catalogs: StandardCatalogs
  disabled: boolean
  onChange: (change: Partial<Draft>) => void
  onCatalogsChange: (catalogs: StandardCatalogs) => void
  onPendingChange: (value: boolean) => void
  onSavingChange: (value: boolean) => void
}

export function StudioStandardFields({ draft, catalogs, disabled, onChange, onCatalogsChange, onPendingChange, onSavingChange }: Props) {
  const [action, setAction] = useState<{ field: StandardCatalogField; id: string; expectedName: string | null } | null>(null)
  const [name, setName] = useState('')
  const [failure, setFailure] = useState<'write' | 'conflict' | null>(null)
  const [saving, setSaving] = useState(false)
  const savingRef = useRef(false)
  const mounted = useRef(false)
  useEffect(() => { mounted.current = true; return () => { mounted.current = false } }, [])
  const labels = { category: 'categoria', channel: 'canal', format: 'formato' }

  function begin(field: StandardCatalogField, id?: string) {
    const existing = id ? catalogs[field].find(item => item.id === id) : undefined
    if (id && !existing) return
    setAction({ field, id: existing?.id ?? crypto.randomUUID(), expectedName: existing?.name ?? null })
    setName(existing?.name ?? '')
    setFailure(null)
    onPendingChange(true)
  }
  function close() {
    if (savingRef.current) return
    setAction(null)
    setFailure(null)
    onPendingChange(false)
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!action || !name.trim() || disabled || savingRef.current || failure === 'conflict') return
    savingRef.current = true
    onSavingChange(true)
    setSaving(true)
    setFailure(null)
    try {
      const next = await saveStandardCatalogEntry(action.field, { id: action.id, name }, action.expectedName)
      if (!mounted.current) return
      const list = catalogs[action.field]
      onCatalogsChange({ ...catalogs, [action.field]: list.some(item => item.id === next.id)
        ? list.map(item => item.id === next.id ? next : item) : [...list, next] })
      setAction(null)
      onPendingChange(false)
    } catch (error) {
      if (mounted.current) setFailure(error instanceof ConflictError ? 'conflict' : 'write')
    } finally {
      savingRef.current = false
      if (mounted.current) { setSaving(false); onSavingChange(false) }
    }
  }
  function update(field: StandardEditorialField, value: string | undefined) {
    const next = { ...(draft.standardValues ?? {}) }
    if (value === undefined) delete next[field]
    else next[field] = value
    onChange({ standardValues: Object.keys(next).length ? next : undefined })
  }
  const label = action ? labels[action.field] : ''
  return <>
    <EditorialStandardFields values={draft.standardValues ?? {}} catalogs={catalogs} disabled={disabled || saving} onChange={update}
      onCreate={field => begin(field)} onRename={(field, id) => begin(field, id)} />
    <Dialog open={!!action} onOpenChange={open => { if (!open) close() }}>
      <DialogContent showCloseButton={!saving}>
        <DialogHeader>
          <DialogTitle>{action?.expectedName === null ? 'Criar' : 'Renomear'} {label}</DialogTitle>
          <DialogDescription>Informe um nome para a opção editorial.</DialogDescription>
        </DialogHeader>
        <form className="studio-catalog-form" onSubmit={event => void submit(event)}>
          <div className="control-group"><label htmlFor="studio-standard-catalog-name">Nome</label>
            <Input id="studio-standard-catalog-name" value={name} disabled={saving} onChange={event => setName(event.target.value)} required />
          </div>
          {failure && <Alert variant="destructive"><AlertDescription>{failure === 'conflict'
            ? 'Esta opção foi alterada em outra aba. Feche e atualize a lista antes de tentar novamente.'
            : 'Não foi possível salvar. O nome continua neste formulário.'}</AlertDescription></Alert>}
          <DialogFooter>
            <Button type="button" variant="outline" disabled={saving} onClick={close}>Cancelar</Button>
            <Button type="submit" disabled={disabled || saving || !name.trim() || failure === 'conflict'}>Salvar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  </>
}
