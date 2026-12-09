import { useId } from 'react'
import { Button } from '@deckjam/ui'
import { Input } from '@deckjam/ui/components/input'
import { Textarea } from '@deckjam/ui/components/textarea'
import { Checkbox } from '@deckjam/ui/components/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@deckjam/ui/components/select'
import { parseNumberDraft, validateFieldValues, type EditorialSchema, type ValueContext } from './schema'

type Props = {
  schema: EditorialSchema
  values: Readonly<Record<string, unknown>>
  context: ValueContext
  /** Human-readable labels for classification IDs, keyed by catalog ID. */
  classificationLabels?: Readonly<Record<string, Readonly<Record<string, string>>>>
  disabled?: boolean
  onChange: (values: Record<string, unknown>) => void
  onConfirm: (values: Readonly<Record<string, unknown>>) => void
}

/** Values passed to onChange are an unconfirmed draft; only onConfirm is a commit request. */
export function EditorialValuesEditor({ schema, values, context, classificationLabels, disabled, onChange, onConfirm }: Props) {
  const prefix = useId()
  const validation = validateFieldValues(schema, values, context)
  function set(id: string, value: unknown) { onChange({ ...values, [id]: value }) }
  function clear(id: string) {
    const next = { ...values }
    delete next[id]
    onChange(next)
  }
  return (
    <section aria-label="Campos adicionais">
      {schema.fields.map((field, index) => {
        const controlId = `${prefix}-${index}`
        const issueId = `${controlId}-issue`
        const issue = validation.issues.find(item => item.fieldId === field.id)
        const value = Object.hasOwn(values, field.id) ? values[field.id] : undefined
        const textValue = typeof value === 'string' || typeof value === 'number' ? String(value) : ''
        const invalid = !!issue && issue.code !== 'missing-required' && issue.code !== 'empty-required'
        const temporalUnavailable = field.type === 'date' && !context.civilDate || field.type === 'instant' && !context.instant
        const catalogs = context.classifications
        const catalog = catalogs && Object.hasOwn(catalogs, field.catalogId ?? '') ? catalogs[field.catalogId!] : undefined
        const labels = classificationLabels && Object.hasOwn(classificationLabels, field.catalogId ?? '') ? classificationLabels[field.catalogId!] : undefined
        const choices = field.type === 'classification'
          ? (Array.isArray(catalog) ? catalog : []).map(id => ({ id, label: labels && Object.hasOwn(labels, id) ? labels[id] : id }))
          : field.options ?? []
        return <div className="control-group" key={field.id}>
          {field.type === 'multipleOptions' ? <fieldset disabled={disabled} aria-describedby={issue ? issueId : undefined}>
            <legend>{field.label}{field.required ? ' (obrigatório para ficar pronto)' : ''}</legend>
            {choices.map(option => <label key={option.id}>
              <Checkbox checked={Array.isArray(value) && value.includes(option.id)} onCheckedChange={checked => {
                const current = Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
                set(field.id, checked ? [...current.filter(id => id !== option.id), option.id] : current.filter(id => id !== option.id))
              }} /> {option.label}
            </label>)}
          </fieldset> : <>
            <label htmlFor={controlId}>{field.label}{field.required ? ' (obrigatório para ficar pronto)' : ''}</label>
            {field.type === 'longText' ? <Textarea id={controlId} value={textValue} disabled={disabled} aria-invalid={invalid} aria-describedby={issue ? issueId : undefined} onChange={event => set(field.id, event.target.value)} />
              : field.type === 'singleOption' || field.type === 'classification' || field.type === 'boolean' ?
                <Select value={typeof value === 'boolean' ? String(value) : typeof value === 'string' ? value : null} disabled={disabled} onValueChange={selected => {
                  if (selected !== null) set(field.id, field.type === 'boolean' ? selected === 'true' : selected)
                }}>
                  <SelectTrigger id={controlId} aria-invalid={invalid} aria-describedby={issue ? issueId : undefined}><SelectValue placeholder="Selecione" /></SelectTrigger>
                  <SelectContent>{(field.type === 'boolean' ? [{ id: 'true', label: 'Sim' }, { id: 'false', label: 'Não' }] : choices).map(option => <SelectItem key={option.id} value={option.id}>{option.label}</SelectItem>)}</SelectContent>
                </Select>
              : <Input id={controlId} type={field.type === 'date' ? 'date' : field.type === 'number' ? 'number' : 'text'} value={textValue} disabled={disabled || temporalUnavailable} aria-invalid={invalid} aria-describedby={issue ? issueId : undefined} onChange={event => {
                const next = event.target.value
                set(field.id, field.type === 'number' ? parseNumberDraft(next) : next)
              }} />}
          </>}
          {issue && <p id={issueId} role="status">{issue.code === 'missing-required' || issue.code === 'empty-required' ? 'Preencha este campo antes de marcar como pronto.' : issue.code === 'unavailable-validator' ? 'Não foi possível validar este campo.' : 'Valor inválido.'}</p>}
          {temporalUnavailable && <p>Este tipo de campo está temporariamente indisponível. O valor existente será preservado.</p>}
          {Object.prototype.hasOwnProperty.call(values, field.id) && <Button type="button" variant="ghost" size="sm" disabled={disabled || temporalUnavailable} onClick={() => clear(field.id)}>Limpar {field.label}</Button>}
        </div>
      })}
      {validation.issues.some(issue => issue.code === 'unknown-field') && <p role="alert">Há valores de campos desconhecidos. Eles precisam ser resolvidos antes de salvar.</p>}
      <Button type="button" disabled={disabled || !validation.canSave} onClick={() => { if (validation.canSave) onConfirm(values) }}>Salvar campos</Button>
    </section>
  )
}
