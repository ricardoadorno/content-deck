import { useId } from 'react'
import { Button } from '@deckjam/ui'
import { Input } from '@deckjam/ui/components/input'
import { Textarea } from '@deckjam/ui/components/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@deckjam/ui/components/select'

export type StandardTextField = 'summary' | 'objective' | 'audience'
export type StandardCatalogField = 'category' | 'channel' | 'format'
export type StandardEditorialField = StandardTextField | StandardCatalogField
export type StandardEditorialValues = Partial<Record<StandardEditorialField, string>>
export type StandardCatalogEntry = { id: string; name: string }
export type StandardCatalogs = Readonly<Record<StandardCatalogField, readonly StandardCatalogEntry[]>>

type Props = {
  values: Readonly<StandardEditorialValues>
  catalogs: StandardCatalogs
  disabled?: boolean
  /** Undefined removes a value; an empty string is a distinct explicit value. */
  onChange: (field: StandardEditorialField, value: string | undefined) => void
  /** The integrator owns dialogs, persistence, conflicts and validation of references. */
  onCreate: (field: StandardCatalogField) => void
  onRename: (field: StandardCatalogField, id: string) => void
}

const textFields: readonly { id: StandardTextField; label: string }[] = [
  { id: 'summary', label: 'Resumo' },
  { id: 'objective', label: 'Objetivo' },
  { id: 'audience', label: 'Público' },
]
const referenceFields: readonly { id: StandardCatalogField; label: string; article: string }[] = [
  { id: 'category', label: 'Categoria', article: 'categoria' },
  { id: 'channel', label: 'Canal', article: 'canal' },
  { id: 'format', label: 'Formato', article: 'formato' },
]

/** Controlled editor: callbacks express requests, not confirmed persistence. */
export function EditorialStandardFields({ values, catalogs, disabled, onChange, onCreate, onRename }: Props) {
  const prefix = useId()
  return <section aria-label="Propriedades editoriais">
    <h2>Propriedades editoriais</h2>
    {textFields.map(field => {
      const controlId = `${prefix}-${field.id}`
      const value = values[field.id]
      return <div className="control-group" key={field.id}>
        <label htmlFor={controlId}>{field.label}</label>
        {field.id === 'summary'
          ? <Textarea id={controlId} value={value ?? ''} disabled={disabled} onChange={event => onChange(field.id, event.target.value)} />
          : <Input id={controlId} value={value ?? ''} disabled={disabled} onChange={event => onChange(field.id, event.target.value)} />}
        {value !== undefined && <Button type="button" variant="ghost" size="sm" disabled={disabled} onClick={() => onChange(field.id, undefined)}>Limpar {field.label}</Button>}
      </div>
    })}
    {referenceFields.map(field => {
      const controlId = `${prefix}-${field.id}`
      const issueId = `${controlId}-issue`
      const value = values[field.id]
      const options = catalogs[field.id]
      const selected = options.find(option => option.id === value)
      const missing = value !== undefined && !selected
      return <div className="control-group" key={field.id}>
        <label htmlFor={controlId}>{field.label}</label>
        <Select value={value ?? null} disabled={disabled} onValueChange={id => {
          if (id !== null && options.some(option => option.id === id)) onChange(field.id, id)
        }}>
          <SelectTrigger id={controlId} aria-invalid={missing} aria-describedby={missing ? issueId : undefined}>
            <SelectValue placeholder="Não definido" />
          </SelectTrigger>
          <SelectContent>{options.map(option => <SelectItem key={option.id} value={option.id}>{option.name}</SelectItem>)}</SelectContent>
        </Select>
        {missing && <p id={issueId} role="status">A referência salva não está disponível. O valor será preservado até ser resolvido.</p>}
        <div className="studio-toolbar">
          {value !== undefined && <Button type="button" variant="ghost" size="sm" disabled={disabled} onClick={() => onChange(field.id, undefined)}>Limpar {field.label}</Button>}
          <Button type="button" variant="outline" size="sm" disabled={disabled} onClick={() => onCreate(field.id)}>Criar {field.article}</Button>
          <Button type="button" variant="outline" size="sm" disabled={disabled || !selected} onClick={() => { if (selected) onRename(field.id, selected.id) }}>Renomear {field.article}</Button>
        </div>
      </div>
    })}
  </section>
}
