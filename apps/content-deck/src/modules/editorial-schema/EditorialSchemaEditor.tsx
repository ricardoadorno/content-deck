import { useId } from 'react'
import { Button } from '@deckjam/ui'
import { Input } from '@deckjam/ui/components/input'
import { Checkbox } from '@deckjam/ui/components/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@deckjam/ui/components/select'
import { isEditorialSchema, type EditorialSchema, type FieldDefinition, type FieldType } from './schema'

const fieldTypes: { value: FieldType; label: string }[] = [
  { value: 'shortText', label: 'Texto curto' }, { value: 'longText', label: 'Texto longo' },
  { value: 'number', label: 'Número' }, { value: 'boolean', label: 'Sim ou não' },
  { value: 'date', label: 'Data' }, { value: 'instant', label: 'Data e hora' },
  { value: 'singleOption', label: 'Uma opção' }, { value: 'multipleOptions', label: 'Múltiplas opções' },
  { value: 'classification', label: 'Classificação' },
]

type SchemaPickerProps = {
  schemas: readonly EditorialSchema[]
  selectedId: string | null
  disabled?: boolean
  onSelect: (schemaId: string) => void
  onCreate: () => void
}

/** Selection and creation are requests; the integrator owns loading and persistence. */
export function EditorialSchemaPicker({ schemas, selectedId, disabled, onSelect, onCreate }: SchemaPickerProps) {
  const prefix = useId()
  return <section aria-label="Schemas editoriais">
    <label id={`${prefix}-schema-label`}>Schema editorial</label>
    <Select value={selectedId} disabled={disabled} onValueChange={value => { if (value) onSelect(value) }}>
      <SelectTrigger aria-labelledby={`${prefix}-schema-label`}><SelectValue placeholder="Selecione um schema" /></SelectTrigger>
      <SelectContent>{schemas.map(schema => <SelectItem key={schema.id} value={schema.id}>{schema.label}</SelectItem>)}</SelectContent>
    </Select>
    <Button type="button" variant="outline" disabled={disabled} onClick={onCreate}>Criar schema</Button>
  </section>
}

type Props = {
  draft: EditorialSchema
  newFieldType: FieldType
  disabled?: boolean
  onChange: (draft: EditorialSchema) => void
  onNewFieldTypeChange: (type: FieldType) => void
  /** Caller creates a new unique, immutable ID; no existing data is removed here. */
  onAddField: (type: FieldType) => void
  onAddOption: (fieldId: string) => void
  /** The caller must check schema evolution and existing data before committing. */
  onConfirm: (schema: EditorialSchema) => void
}

export function EditorialSchemaEditor({ draft, newFieldType, disabled, onChange, onNewFieldTypeChange, onAddField, onAddOption, onConfirm }: Props) {
  const prefix = useId()
  function changeField(index: number, next: FieldDefinition) {
    onChange({ ...draft, fields: draft.fields.map((field, i) => i === index ? next : field) })
  }
  const valid = isEditorialSchema(draft)
  return (
    <section aria-label="Configuração do schema">
      <div className="control-group">
        <label htmlFor={`${prefix}-name`}>Nome do schema</label>
        <Input id={`${prefix}-name`} value={draft.label} disabled={disabled} onChange={event => onChange({ ...draft, label: event.target.value })} />
      </div>
      {draft.fields.map((field, index) => (
        <fieldset key={field.id} disabled={disabled}>
          <legend>Campo {index + 1}: {field.label || 'sem nome'}</legend>
          <p>Tipo: {fieldTypes.find(type => type.value === field.type)?.label}</p>
          <label htmlFor={`${prefix}-label-${index}`}>Nome do campo</label>
          <Input id={`${prefix}-label-${index}`} value={field.label} onChange={event => changeField(index, { ...field, label: event.target.value })} />
          <label>
            <Checkbox checked={field.required} onCheckedChange={checked => changeField(index, { ...field, required: checked })} />
            Obrigatório para ficar pronto
          </label>
          {field.type === 'classification' && <div className="control-group">
            <label htmlFor={`${prefix}-catalog-${index}`}>Identificador do catálogo</label>
            <Input id={`${prefix}-catalog-${index}`} value={field.catalogId ?? ''} onChange={event => changeField(index, { ...field, catalogId: event.target.value })} />
          </div>}
          {field.options && <fieldset>
            <legend>Opções</legend>
            {field.options.map((option, optionIndex) => <div className="control-group" key={option.id}>
              <label htmlFor={`${prefix}-option-${index}-${optionIndex}`}>Nome da opção {optionIndex + 1}</label>
              <Input id={`${prefix}-option-${index}-${optionIndex}`} value={option.label} onChange={event => changeField(index, {
                ...field, options: field.options!.map((item, i) => i === optionIndex ? { ...item, label: event.target.value } : item),
              })} />
            </div>)}
            <Button type="button" variant="outline" onClick={() => onAddOption(field.id)}>Adicionar opção</Button>
          </fieldset>}
        </fieldset>
      ))}
      <div className="control-group">
        <label id={`${prefix}-type-label`}>Tipo do novo campo</label>
        <Select value={newFieldType} disabled={disabled} onValueChange={value => { if (value) onNewFieldTypeChange(value as FieldType) }}>
          <SelectTrigger aria-labelledby={`${prefix}-type-label`}><SelectValue /></SelectTrigger>
          <SelectContent>{fieldTypes.filter(type => type.value !== 'date' && type.value !== 'instant').map(type => <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>)}</SelectContent>
        </Select>
        <Button type="button" variant="outline" disabled={disabled} onClick={() => onAddField(newFieldType)}>Adicionar campo</Button>
      </div>
      <p>Campos adicionais de data e hora ainda não estão disponíveis.</p>
      {!valid && <p role="status">Preencha nomes e identificadores válidos antes de salvar o schema.</p>}
      <Button type="button" disabled={disabled || !valid} onClick={() => { if (valid) onConfirm(draft) }}>Salvar schema</Button>
    </section>
  )
}
