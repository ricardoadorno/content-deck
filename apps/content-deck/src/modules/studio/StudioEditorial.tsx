import { useEffect, useRef, useState } from 'react'
import { Button } from '@deckjam/ui'
import { EditorialSchemaEditor, EditorialSchemaPicker } from '../editorial-schema/EditorialSchemaEditor'
import { EditorialValuesEditor } from '../editorial-schema/EditorialValuesEditor'
import { DEFAULT_SCHEMA, type EditorialSchema, type FieldType } from '../editorial-schema/schema'
import { isCivilDate, isInstant } from '../editorial-dates/dates'
import { saveEditorialSchema, type Draft } from './artifacts'
import type { Catalog } from './StudioClassification'

type Props = {
  draft: Draft
  schemas: EditorialSchema[]
  catalog: Catalog
  disabled: boolean
  onChange: (change: Partial<Draft>) => void
  onSchemasChange: (schemas: EditorialSchema[]) => void
  onPendingChange: (pending: boolean) => void
  onSavingChange: (saving: boolean) => void
}

export function StudioEditorial({ draft, schemas, catalog, disabled, onChange, onSchemasChange, onPendingChange, onSavingChange }: Props) {
  const [edit, setEdit] = useState<EditorialSchema | null>(null)
  const [fieldType, setFieldType] = useState<FieldType>('shortText')
  const [failure, setFailure] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const savingRef = useRef(false)
  const mounted = useRef(false)
  useEffect(() => { mounted.current = true; return () => { mounted.current = false } }, [])
  const selected = schemas.find(schema => schema.id === (draft.schemaId ?? DEFAULT_SCHEMA.id))
  const [values, setValues] = useState<Record<string, unknown>>({ ...(draft.schemaValues ?? {}) })
  const [valuesDirty, setValuesDirty] = useState(false)
  const context = { civilDate: isCivilDate, instant: isInstant, classifications: { states: catalog.states.map(item => item.id), tags: catalog.tags.map(item => item.id) } }
  async function saveSchema(value: EditorialSchema) {
    if (savingRef.current) return
    savingRef.current = true
    onSavingChange(true)
    setSaving(true)
    setFailure(null)
    const previous = schemas.find(schema => schema.id === value.id)
    try {
      const saved = await saveEditorialSchema({ ...value, version: (previous?.version ?? 0) + 1 }, previous?.version ?? null)
      if (!mounted.current) return
      onSchemasChange([...schemas.filter(schema => schema.id !== saved.id), saved])
      setEdit(null)
      onPendingChange(valuesDirty)
    } catch {
      if (mounted.current) setFailure('Não foi possível salvar o schema; ele pode ter mudado ou conter alterações incompatíveis. Sua edição continua aqui.')
    } finally {
      savingRef.current = false
      if (mounted.current) { setSaving(false); onSavingChange(false) }
    }
  }
  return <aside aria-label="Schema editorial">
    <EditorialSchemaPicker schemas={schemas} selectedId={selected?.id ?? null} disabled={disabled || saving || valuesDirty || !!edit} onCreate={() => {
      setEdit({ id: crypto.randomUUID(), version: 1, label: '', fields: [] }); setFailure(null); onPendingChange(true)
    }} onSelect={id => {
      if (id === selected?.id) return
      if (Object.keys(draft.schemaValues ?? {}).length) {
        setFailure('Limpe os valores adicionais antes de trocar o schema.'); return
      }
      onChange({ schemaId: id, schemaValues: {} }); setValues({}); setFailure(null)
    }} />
    {selected && selected.id !== DEFAULT_SCHEMA.id && <Button type="button" variant="outline" disabled={disabled || saving || !!edit} onClick={() => { setEdit(structuredClone(selected)); setFailure(null); onPendingChange(true) }}>Editar schema</Button>}
    {failure && <p role="alert">{failure}</p>}
    {edit && <><EditorialSchemaEditor draft={edit} newFieldType={fieldType} disabled={disabled || saving} onChange={setEdit} onNewFieldTypeChange={setFieldType}
      onAddField={type => setEdit(current => current && ({ ...current, fields: [...current.fields, {
        id: crypto.randomUUID(), label: '', type, required: false,
        ...(type === 'singleOption' || type === 'multipleOptions' ? { options: [] } : {}),
        ...(type === 'classification' ? { catalogId: 'tags' } : {}),
      }] }))}
      onAddOption={fieldId => setEdit(current => current && ({ ...current, fields: current.fields.map(field => field.id === fieldId
        ? { ...field, options: [...(field.options ?? []), { id: crypto.randomUUID(), label: '' }] } : field) }))}
      onConfirm={value => void saveSchema(value)} /><Button type="button" variant="ghost" disabled={saving} onClick={() => { setEdit(null); onPendingChange(valuesDirty) }}>Cancelar edição do schema</Button></>}
    {selected && selected.fields.length > 0 && <EditorialValuesEditor schema={selected} values={values} context={context} disabled={disabled || saving} onChange={next => { if (savingRef.current) return; setValues(next); setValuesDirty(true); onPendingChange(true) }} onConfirm={next => {
      if (savingRef.current) return
      onChange({ schemaValues: { ...next } }); setValuesDirty(false); onPendingChange(!!edit)
    }} />}
    {valuesDirty && <p role="status">Há valores adicionais ainda não enviados para salvar.</p>}
  </aside>
}
