import { useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Building2 } from 'lucide-react'
import { FormActions } from '#components/patterns/form-actions'
import { Button } from '#components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#components/ui/card'
import { Checkbox } from '#components/ui/checkbox'
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from '#components/ui/combobox'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from '#components/ui/field'
import { InputGroup, InputGroupAddon, InputGroupInput } from '#components/ui/input-group'
import { RadioGroup, RadioGroupItem } from '#components/ui/radio-group'
import { Separator } from '#components/ui/separator'
import { Slider } from '#components/ui/slider'
import { useToastManager } from '#components/ui/toast'

interface WorkspaceSettings {
  name: string
  team: string | null
  visibility: 'team' | 'private'
  notifications: boolean
  limit: number
}

const teams = ['Design de produto', 'Pesquisa', 'Infraestrutura e operações', 'Design de marca']
const initialSettings: WorkspaceSettings = {
  name: 'Núcleo de Produto',
  team: null,
  visibility: 'team',
  notifications: true,
  limit: 20,
}

export function WorkspaceForm({ disabled = false, onSave }: {
  disabled?: boolean
  onSave?: (settings: WorkspaceSettings) => void
}) {
  const id = useId()
  const titleRef = useRef<HTMLInputElement>(null)
  const toast = useToastManager()
  const [saved, setSaved] = useState(initialSettings)
  const [draft, setDraft] = useState(initialSettings)
  const [invalid, setInvalid] = useState(false)

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (disabled) return

    const name = draft.name.trim()
    if (!name) {
      setInvalid(true)
      titleRef.current?.focus()
      return
    }

    const next = { ...draft, name }
    setInvalid(false)
    setDraft(next)
    setSaved(next)
    onSave?.(next)
    toast.add({ type: 'success', title: 'Preferências salvas', description: `As configurações de ${name} foram atualizadas.` })
  }

  function reset() {
    setDraft(saved)
    setInvalid(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle><h3 className="type-title" id={`${id}-title`}>Preferências do espaço</h3></CardTitle>
        <CardDescription>Defina equipe, visibilidade e capacidade de trabalho.</CardDescription>
      </CardHeader>
      <CardContent>
        <form aria-labelledby={`${id}-title`} className="flex flex-col gap-5" onSubmit={save} noValidate>
          <FieldGroup className="grid sm:grid-cols-2">
            <Field data-disabled={disabled || undefined} data-invalid={invalid || undefined}>
              <FieldLabel htmlFor={`${id}-name`}>Nome do espaço</FieldLabel>
              <InputGroup>
                <InputGroupInput id={`${id}-name`} ref={titleRef} name="name" maxLength={80} required disabled={disabled}
                  value={draft.name} aria-invalid={invalid || undefined} aria-describedby={invalid ? `${id}-error` : undefined}
                  onChange={(event) => {
                    const name = event.target.value
                    setDraft((current) => ({ ...current, name }))
                    if (name.trim()) setInvalid(false)
                  }} />
                <InputGroupAddon><Building2 aria-hidden="true" /></InputGroupAddon>
              </InputGroup>
              {invalid && <FieldError id={`${id}-error`}>Informe um nome para o espaço.</FieldError>}
            </Field>

            <Field data-disabled={disabled || undefined}>
              <FieldLabel id={`${id}-team-label`} htmlFor={`${id}-team`}>Equipe responsável</FieldLabel>
              <Combobox items={teams} value={draft.team} disabled={disabled}
                onValueChange={(team) => setDraft((current) => ({ ...current, team }))}>
                <ComboboxInput id={`${id}-team`} placeholder="Busque uma equipe" disabled={disabled} showClear />
                <ComboboxContent>
                  <ComboboxEmpty>Nenhuma equipe encontrada.</ComboboxEmpty>
                  <ComboboxList aria-labelledby={`${id}-team-label`}>{(team: string) => <ComboboxItem key={team} value={team}>{team}</ComboboxItem>}</ComboboxList>
                </ComboboxContent>
              </Combobox>
            </Field>
          </FieldGroup>

          <Separator />

          <FieldGroup className="grid sm:grid-cols-2">
            <FieldSet>
              <FieldLegend id={`${id}-visibility`} variant="label">Visibilidade</FieldLegend>
              <RadioGroup value={draft.visibility} aria-labelledby={`${id}-visibility`} disabled={disabled}
                onValueChange={(visibility) => {
                  if (visibility === 'team' || visibility === 'private') setDraft((current) => ({ ...current, visibility }))
                }}>
                <Field orientation="horizontal" data-disabled={disabled || undefined}>
                  <RadioGroupItem id={`${id}-visibility-team`} value="team" />
                  <FieldLabel htmlFor={`${id}-visibility-team`} className="font-normal">Pessoas da equipe</FieldLabel>
                </Field>
                <Field orientation="horizontal" data-disabled={disabled || undefined}>
                  <RadioGroupItem id={`${id}-visibility-private`} value="private" />
                  <FieldLabel htmlFor={`${id}-visibility-private`} className="font-normal">Somente pessoas convidadas</FieldLabel>
                </Field>
              </RadioGroup>
            </FieldSet>

            <FieldSet>
              <FieldLegend variant="label">Notificações</FieldLegend>
              <Field orientation="horizontal" data-disabled={disabled || undefined}>
                <Checkbox id={`${id}-notifications`} checked={draft.notifications} disabled={disabled}
                  onCheckedChange={(notifications) => setDraft((current) => ({ ...current, notifications }))} />
                <FieldLabel htmlFor={`${id}-notifications`} className="font-normal">Receber resumo semanal</FieldLabel>
              </Field>
            </FieldSet>
          </FieldGroup>

          <Field data-disabled={disabled || undefined}>
            <div className="flex flex-wrap justify-between gap-2">
              <p className="text-sm font-medium">Limite de projetos ativos</p>
              <span className="text-sm tabular-nums text-muted-foreground" aria-hidden="true">{draft.limit} projetos</span>
            </div>
            <Slider min={5} max={50} step={5} value={draft.limit} disabled={disabled}
              getAriaLabel={() => 'Limite de projetos ativos'}
              getAriaValueText={(_, value) => `${value} projetos`}
              onValueChange={(limit) => {
                if (typeof limit === 'number') setDraft((current) => ({ ...current, limit }))
              }} />
            <FieldDescription>Escolha entre 5 e 50 projetos simultâneos.</FieldDescription>
          </Field>

          <FormActions>
            <Button type="button" variant="outline" disabled={disabled} onClick={reset}>Descartar edição</Button>
            <Button type="submit" disabled={disabled}>Salvar preferências</Button>
          </FormActions>
        </form>
      </CardContent>
    </Card>
  )
}
