import { useRef, useState } from 'react'
import { EditorialExchange, type ExchangeActivity, type ImportPreview, type ImportPreviewItem } from '../editorial-exchange/EditorialExchange'
import { decodeExchange, type DecodedExchange } from '../editorial-exchange/codec'
import { prepareImportItem } from '../editorial-exchange/prepare-import'
import { projectConfirmedSnapshot } from '../editorial-exchange/project'
import { exchangeTemporal } from '../editorial-exchange/temporal'
import { planDependencies } from '../editorial-exchange/dependencies'
import type { EditorialSchema } from '../editorial-schema/schema'
import { importExchangeItem, readExchangeSnapshot, type Artifact } from './artifacts'
import { projectStudioBody } from './StudioEditor'

const availableFields = [
  { id: 'title', label: 'Título' }, { id: 'body', label: 'Conteúdo' },
  { id: 'status', label: 'Estado' }, { id: 'tags', label: 'Tags' },
  { id: 'createdAt', label: 'Criação' }, { id: 'updatedAt', label: 'Última edição' },
  { id: 'dueDate', label: 'Prazo de publicação' },
  { id: 'summary', label: 'Resumo' }, { id: 'objective', label: 'Objetivo' }, { id: 'audience', label: 'Público' },
  { id: 'category', label: 'Categoria' }, { id: 'channel', label: 'Canal' }, { id: 'format', label: 'Formato' },
]

/** The UI exposes only the subset supported by the current storage contract. */
export function StudioExchange({ items, schemas, onImported }: { items: readonly Artifact[]; schemas: readonly EditorialSchema[]; onImported: () => void }) {
  const [selected, setSelected] = useState<{ itemIds: string[]; fieldIds: string[] }>({ itemIds: [], fieldIds: [] })
  const [activity, setActivity] = useState<ExchangeActivity>('idle')
  const [preview, setPreview] = useState<ImportPreview | null>(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const pending = useRef<{ token: string; decoded: DecodedExchange } | null>(null)
  const active = useRef(false)

  async function exportSelection(selection: { itemIds: string[]; fieldIds: string[] }) {
    if (active.current) return
    active.current = true; setActivity('exporting'); setError(''); setMessage('')
    try {
      const snapshot = await readExchangeSnapshot()
      const json = projectConfirmedSnapshot({ snapshot, itemIds: selection.itemIds, selection: selection.fieldIds, temporal: exchangeTemporal,
        validateBody: (body, content) => projectStudioBody(body.document) === content })
      const link = document.createElement('a')
      const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }))
      try { link.href = url; link.download = 'content-deck.json'; link.click() } finally { setTimeout(() => URL.revokeObjectURL(url), 1000) }
      setMessage('Arquivo preparado com os campos selecionados. Outros campos não foram incluídos.')
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Não foi possível preparar a exportação.') }
    finally { active.current = false; setActivity('idle') }
  }

  async function prepare(file: File) {
    if (active.current) return
    active.current = true; setActivity('preparing'); setError(''); setMessage(''); setPreview(null); pending.current = null
    try {
      const decoded = decodeExchange(await file.text())
      const snapshot = await readExchangeSnapshot()
      const existing = new Set(snapshot.pieces.map(piece => piece.id))
      const reports: ImportPreviewItem[] = decoded.rejectedItems.map(item => ({ index: item.index, label: `Item ${item.index + 1}`, status: 'rejected', detail: 'Item inválido ou identidade duplicada no arquivo.' }))
      decoded.items.forEach((item, position) => {
        const index = decoded.acceptedIndexes[position]
        const plan = planDependencies(decoded, index, { schemas: snapshot.schemas, catalogs: { ...snapshot.catalog, ...snapshot.standardCatalogs } })
        if (!plan.ok) { reports.push({ index, label: `Item ${index + 1}`, status: 'rejected', detail: plan.reason }); return }
        const decision = prepareImportItem({ decoded, sourceIndex: index, target: { exists: existing.has(item.sourceId), states: plan.value.catalogs.states, tags: plan.value.catalogs.tags,
          standardCatalogs: { category: plan.value.catalogs.category, channel: plan.value.catalogs.channel, format: plan.value.catalogs.format }, schemas: plan.value.schemas }, projectBody: projectStudioBody, temporal: exchangeTemporal })
        reports.push({ index, label: `Item ${index + 1}`, status: decision.status,
          detail: decision.status === 'rejected' ? decision.reason : [decision.omitted.length ? `Campos não incluídos: ${decision.omitted.join(', ')}.` : '', plan.created.length ? `Serão criados: ${plan.created.join(', ')}.` : ''].filter(Boolean).join(' ') || undefined })
      })
      const token = crypto.randomUUID()
      pending.current = { token, decoded }
      setPreview({ token, items: reports.sort((a, b) => a.index - b.index) })
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Não foi possível analisar o arquivo.') }
    finally { active.current = false; setActivity('idle') }
  }

  async function confirm(token: string) {
    const operation = pending.current
    if (active.current || !operation || operation.token !== token || !preview || preview.token !== token) return
    active.current = true; setActivity('importing'); setError(''); setMessage('')
    const reports = preview.items.map(item => ({ ...item }))
    let imported = false
    try {
      for (const report of reports) {
        if (report.status !== 'ready') continue
        try {
          const decision = await importExchangeItem(operation.decoded, report.index, projectStudioBody)
          if (decision.status === 'ready') { report.status = 'imported'; report.detail = undefined; imported = true }
          else { report.status = 'rejected'; report.detail = decision.reason }
        } catch { report.status = 'failed'; report.detail = 'Não foi possível concluir a gravação deste item.' }
        setPreview({ token, items: [...reports] })
      }
      pending.current = null
      if (imported) onImported()
    } finally { active.current = false; setActivity('idle') }
  }

  const selectedSchemaIds = new Set(items.filter(item => selected.itemIds.includes(item.id)).map(item => item.schemaId))
  const extraFields = new Map<string, string>()
  for (const schema of schemas) if (selectedSchemaIds.has(schema.id)) {
    for (const field of schema.fields) extraFields.set(field.id, extraFields.has(field.id) ? `${field.label} (${field.id})` : `${field.label} — ${schema.label}`)
  }
  return <EditorialExchange items={items.map(item => ({ id: item.id, label: item.title || 'Sem título' }))} fields={[...availableFields, ...[...extraFields].map(([id, label]) => ({ id, label }))]}
    selectedItemIds={selected.itemIds} selectedFieldIds={selected.fieldIds} activity={activity} preview={preview}
    message={message} error={error} onSelectionChange={setSelected} onExport={selection => void exportSelection(selection)}
    onPrepareImport={file => void prepare(file)} onConfirmImport={token => void confirm(token)} />
}
