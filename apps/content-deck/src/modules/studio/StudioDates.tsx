import { Input } from '@deckjam/ui/components/input'
import { formatInstant, instantFromMilliseconds, isCivilDate } from '../editorial-dates/dates'
import type { Artifact } from './artifacts'

function ConfirmedInstant({ value }: { value?: number }) {
  if (value === undefined) return <span>Desconhecida</span>
  try {
    return <time dateTime={instantFromMilliseconds(value).toString()}>{formatInstant(value)}</time>
  } catch {
    return <span>Data indisponível ({value} ms desde 1970)</span>
  }
}

export function StudioDates({ confirmed, dueDate, disabled, onChange }: {
  confirmed: Artifact | null; dueDate?: string; disabled: boolean; onChange: (value: string | undefined) => void
}) {
  const invalid = dueDate !== undefined && !isCivilDate(dueDate)
  return <section aria-labelledby="studio-dates-title" className="studio-inspector">
    <h2 id="studio-dates-title">Datas</h2>
    <div><span>Criação: </span><ConfirmedInstant value={confirmed?.createdAt} /></div>
    <div><span>Última alteração: </span><ConfirmedInstant value={confirmed?.updatedAt} /></div>
    <div className="control-group">
      <label htmlFor="studio-due-date">Prazo de publicação</label>
      <Input id="studio-due-date" type="text" inputMode="numeric" placeholder="AAAA-MM-DD" value={dueDate ?? ''} disabled={disabled}
        aria-invalid={invalid} aria-describedby="studio-due-date-help" onChange={event => onChange(event.target.value || undefined)} />
      <p id="studio-due-date-help" className="hint">{invalid ? 'Informe uma data válida no formato AAAA-MM-DD.' : 'Opcional. Use AAAA-MM-DD; não publica automaticamente.'}</p>
    </div>
  </section>
}
