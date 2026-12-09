import { useId, useState } from 'react'
import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@deckjam/ui'
import { Checkbox } from '@deckjam/ui/components/checkbox'
import { Input } from '@deckjam/ui/components/input'
import { EXCHANGE_LIMITS } from './codec'

type Choice = { id: string; label: string }
export type ImportPreviewItem = {
  /** Index in the original file, including rejected items. */
  index: number
  label: string
  status: 'ready' | 'rejected' | 'pending' | 'imported' | 'failed'
  detail?: string
}
/** token must uniquely identify each preparation, even for the same file. */
export type ImportPreview = { token: string; items: readonly ImportPreviewItem[] }
export type ExchangeActivity = 'idle' | 'exporting' | 'preparing' | 'importing'

type Props = {
  items: readonly Choice[]
  fields: readonly Choice[]
  selectedItemIds: readonly string[]
  selectedFieldIds: readonly string[]
  activity: ExchangeActivity
  preview: ImportPreview | null
  /** Messages are supplied only after the integrator has the relevant result. */
  message?: string
  error?: string
  onSelectionChange: (selection: { itemIds: string[]; fieldIds: string[] }) => void
  onExport: (selection: { itemIds: string[]; fieldIds: string[] }) => void
  /** Clear any previous preview immediately, then prepare/validate; selecting a file does not import. */
  onPrepareImport: (file: File) => void
  /** The integrator must revalidate the preview before writing. */
  onConfirmImport: (previewToken: string) => void
}

const statusLabels: Record<ImportPreviewItem['status'], string> = {
  ready: 'Pronto para importar', rejected: 'Rejeitado', pending: 'Pendente',
  imported: 'Importado', failed: 'Falha na importação',
}

/** Controlled UI: selection, preview, persistence and operation results belong to its integrator. */
export function EditorialExchange({ items, fields, selectedItemIds, selectedFieldIds, activity, preview, message, error,
  onSelectionChange, onExport, onPrepareImport, onConfirmImport }: Props) {
  const id = useId()
  const [fileError, setFileError] = useState('')
  const [invalidatedToken, setInvalidatedToken] = useState<string | null>(null)
  const [importOpen, setImportOpen] = useState(false)
  const [exportOpen, setExportOpen] = useState(false)
  const [lastAction, setLastAction] = useState<'import' | 'export'>('import')
  const busy = activity !== 'idle'
  function change(choices: readonly Choice[], selected: readonly string[], target: string, checked: boolean) {
    // Preserve the order shown and discard stale IDs when the available list changes.
    const next = new Set(selected)
    if (checked) next.add(target); else next.delete(target)
    return choices.filter(choice => next.has(choice.id)).map(choice => choice.id)
  }
  const visibleItems = items.filter(item => selectedItemIds.includes(item.id)).map(item => item.id)
  const visibleFields = fields.filter(field => selectedFieldIds.includes(field.id)).map(field => field.id)
  return <section aria-label="Importação e exportação editorial" aria-busy={busy} className="flex flex-wrap items-center gap-2">
    <Dialog open={importOpen} onOpenChange={open => { if (!busy) setImportOpen(open) }}>
      <DialogTrigger render={<Button type="button" variant="outline" disabled={busy} />}>Importar conteúdos</DialogTrigger>
      <DialogContent showCloseButton={!busy}>
        <DialogHeader>
          <DialogTitle>Importar conteúdos</DialogTitle>
          <DialogDescription>Selecione um arquivo JSON e confira a prévia antes de importar.</DialogDescription>
        </DialogHeader>
        <div className="control-group">
          <label htmlFor={`${id}-file`}>Arquivo JSON</label>
          <Input id={`${id}-file`} type="file" accept="application/json,.json" disabled={busy} onChange={event => {
            const file = event.currentTarget.files?.[0]
            event.currentTarget.value = ''
            if (file && preview) setInvalidatedToken(preview.token)
            setFileError('')
            if (file) setLastAction('import')
            if (file && file.size > EXCHANGE_LIMITS.bytes) {
              setFileError('Arquivo excede o limite de 10 MiB e não foi analisado.')
            } else if (file) onPrepareImport(file)
          }} />
          <p>Limite: 10 MiB. O arquivo será analisado antes da confirmação. Nenhum conteúdo é importado nesta etapa. Erros na estrutura geral podem impedir a análise de todos os itens.</p>
        </div>
        {(activity === 'preparing' || activity === 'importing') && <p role="status">{activity === 'preparing' ? 'Analisando arquivo…' : 'Importando conteúdos…'}</p>}
        {fileError && <p role="alert">{fileError}</p>}
        {lastAction === 'import' && error && <p role="alert">{error}</p>}
        {preview && preview.token !== invalidatedToken && <section aria-label="Prévia e resultados da importação">
          <h3>Prévia e resultados</h3>
          {preview.items.length === 0 ? <p>Nenhum item no arquivo.</p> : <ul>
            {preview.items.map(item => <li key={item.index}>
              <span>{item.label} — {statusLabels[item.status]}</span>{item.detail && <p>{item.detail}</p>}
            </li>)}
          </ul>}
        </section>}
        <DialogFooter>
          <Button type="button" variant="outline" disabled={busy} onClick={() => setImportOpen(false)}>Fechar</Button>
          {preview && preview.token !== invalidatedToken && <Button type="button" disabled={busy || !preview.items.some(item => item.status === 'ready')}
            onClick={() => onConfirmImport(preview.token)}>Importar itens prontos</Button>}
        </DialogFooter>
      </DialogContent>
    </Dialog>
    <Dialog open={exportOpen} onOpenChange={open => { if (!busy) setExportOpen(open) }}>
      <DialogTrigger render={<Button type="button" variant="outline" disabled={busy} />}>Exportar conteúdos</DialogTrigger>
      <DialogContent showCloseButton={!busy} className="max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Exportar conteúdos</DialogTitle>
          <DialogDescription>Selecione os conteúdos e campos para exportar. As definições completas dos schemas usados, incluindo nomes e opções de campos não selecionados, acompanham os valores.</DialogDescription>
        </DialogHeader>
        <fieldset disabled={busy}>
          <legend>Conteúdos</legend>
          {items.length === 0 && <p>Nenhum conteúdo disponível.</p>}
          {items.map((item, index) => <div key={item.id}>
            <Checkbox id={`${id}-item-${index}`} disabled={busy} checked={visibleItems.includes(item.id)} onCheckedChange={checked =>
              onSelectionChange({ itemIds: change(items, visibleItems, item.id, checked === true), fieldIds: visibleFields })} />
            <label htmlFor={`${id}-item-${index}`}>{item.label}</label>
          </div>)}
        </fieldset>
        <fieldset disabled={busy}>
          <legend>Campos</legend>
          {fields.length === 0 && <p>Nenhum campo disponível.</p>}
          {fields.map((field, index) => <div key={field.id}>
            <Checkbox id={`${id}-field-${index}`} disabled={busy} checked={visibleFields.includes(field.id)} onCheckedChange={checked =>
              onSelectionChange({ itemIds: visibleItems, fieldIds: change(fields, visibleFields, field.id, checked === true) })} />
            <label htmlFor={`${id}-field-${index}`}>{field.label}</label>
          </div>)}
        </fieldset>
        {activity === 'exporting' && <p role="status">Preparando exportação…</p>}
        {lastAction === 'export' && error && <p role="alert">{error}</p>}
        {lastAction === 'export' && message && <p role="status">{message}</p>}
        <DialogFooter>
          <Button type="button" variant="outline" disabled={busy} onClick={() => setExportOpen(false)}>Fechar</Button>
          <Button type="button" disabled={busy || visibleItems.length === 0 || visibleFields.length === 0}
            onClick={() => { setLastAction('export'); onExport({ itemIds: visibleItems, fieldIds: visibleFields }) }}>Exportar seleção</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </section>
}
