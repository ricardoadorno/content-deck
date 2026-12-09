import { useId, useLayoutEffect, useState } from 'react'
import type { FormEvent } from 'react'
import Color from 'colorjs.io'
import { Bookmark, Check, CircleAlert } from 'lucide-react'
import { Badge } from '#components/ui/badge'
import { Button, buttonVariants } from '#components/ui/button'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '#components/ui/card'
import { Field, FieldError, FieldLabel } from '#components/ui/field'
import { Input } from '#components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '#components/ui/select'
import { Textarea } from '#components/ui/textarea'
import { builtInPresets, loadPresets, paletteGroups, paletteItems, storePresets, typographyFields } from './lab-settings'
import type { LabPreset, LabSettings, TypographyField } from './lab-settings'

type Option = { value: string; label: string }
type OptionGroup = { label?: string; items: Option[] }

const sampleText = 'Quanto espaço uma ideia precisa? Ajuste as cores, a tipografia e o respiro para encontrar uma composição que funcione.'
const ratioFormat = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2, minimumFractionDigits: 2 })

function formatRatio(ratio: number) {
  return `${ratioFormat.format(Math.floor(ratio * 100) / 100)}:1`
}

function LabSelect({ label, groups, items, value, onChange, wide }: {
  label: string
  groups?: OptionGroup[]
  items: Option[]
  value: string
  onChange: (value: string) => void
  wide?: boolean
}) {
  const id = useId()

  return (
    <Field className={wide ? 'min-w-0 col-span-2 min-[360px]:col-span-1' : 'min-w-0'}>
      <FieldLabel id={`${id}-label`} htmlFor={id}>{label}</FieldLabel>
      <Select items={items} value={value} onValueChange={(nextValue) => {
        if (nextValue !== null) onChange(nextValue)
      }}>
        <SelectTrigger id={id} aria-labelledby={`${id}-label`} className="min-w-0">
          <SelectValue className="min-w-0" />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {(groups ?? [{ items }]).map((group) => (
            <SelectGroup key={group.label ?? label}>
              {group.label && <SelectLabel>{group.label}</SelectLabel>}
              {group.items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {groups && <span aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 rounded-sm border border-border"
                    style={{ backgroundColor: `var(--${item.value})` }} />}
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
    </Field>
  )
}

export default function AppearanceLab({ persist = false }: { persist?: boolean }) {
  const id = useId()
  const [settings, setSettings] = useState<LabSettings>(builtInPresets[0].settings)
  const [text, setText] = useState(sampleText)
  const [palette, setPalette] = useState<Record<string, Color> | null>(null)
  const [presets, setPresets] = useState<LabPreset[]>(() => persist ? loadPresets() : [])
  const [name, setName] = useState('')
  const [nameError, setNameError] = useState('')
  const [notice, setNotice] = useState('')

  useLayoutEffect(() => {
    const root = document.documentElement
    function readPalette() {
      const styles = getComputedStyle(root)
      setPalette(Object.fromEntries(paletteItems.map(({ value }) =>
        [value, new Color(styles.getPropertyValue(`--${value}`).trim())],
      )))
    }

    readPalette()
    const observer = new MutationObserver(readPalette)
    observer.observe(root, { attributes: true, attributeFilter: ['class', 'style'] })
    return () => observer.disconnect()
  }, [])

  const size = Number(settings.size)
  const weight = Number(settings.weight)
  const largeText = size >= 24 || (size >= 14 * 4 / 3 && weight >= 700)
  const minimum = largeText ? 3 : 4.5
  const background = palette?.[settings.background]
  const ratio = background && palette ? background.contrastWCAG21(palette[settings.foreground]) : undefined
  const passes = ratio !== undefined && ratio >= minimum
  const suggestions = background && palette
    ? paletteGroups.slice(1).flatMap(({ items }) =>
      items.map(({ value }) => ({ value, ratio: background.contrastWCAG21(palette[value]) }))
        .filter((option) => option.ratio >= minimum)
        .sort((first, second) => second.ratio - first.ratio)
        .slice(0, 1),
    ).sort((first, second) => second.ratio - first.ratio).slice(0, 4)
    : []

  function update(field: keyof LabSettings, value: string) {
    setSettings((current) => ({ ...current, [field]: value }))
  }

  function applyPreset(preset: LabPreset) {
    setSettings(preset.settings)
    setNotice(`Combinação “${preset.name}” aplicada.`)
  }

  function savePreset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!passes) return

    const trimmedName = name.trim()
    const current = persist ? loadPresets() : presets
    if (!trimmedName || [...builtInPresets, ...current].some(({ name }) => name.toLocaleLowerCase('pt-BR') === trimmedName.toLocaleLowerCase('pt-BR'))) {
      setNameError(trimmedName ? 'Já existe uma combinação com esse nome.' : 'Informe um nome para a combinação.')
      return
    }

    const next = [...current, { name: trimmedName, settings }]
    try {
      if (persist) storePresets(next)
      setPresets(next)
      setName('')
      setNotice(`Combinação “${trimmedName}” salva.`)
    } catch {
      setNotice('O navegador não conseguiu salvar a combinação.')
    }
  }

  return (
    <div className="@container/appearance grid gap-6 pt-8 lg:pt-12">
      <header className="grid gap-2">
        <h1 className="type-heading">Laboratório visual</h1>
        <p className="max-w-prose text-muted-foreground">Combine cores e tipografia, confira o contraste e salve configurações para reutilizar.</p>
      </header>

      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Combinações prontas">
        {builtInPresets.map((preset) => (
          <Button key={preset.name} variant="outline" onClick={() => applyPreset(preset)}>{preset.name}</Button>
        ))}
      </div>

      <div className="grid items-start gap-5 @4xl/appearance:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)]">
        <Card className="min-w-0">
          <CardHeader className="items-center">
            <CardTitle><h2 id={`${id}-settings`} tabIndex={-1} className="type-title">Ajustes</h2></CardTitle>
            <CardAction className="@4xl/appearance:hidden">
              <a className={buttonVariants({ variant: 'ghost', size: 'sm' })} href={`#${id}-preview`}>Ver prévia</a>
            </CardAction>
          </CardHeader>
          <CardContent className="grid gap-4">
            <LabSelect label="Cor do texto" items={paletteItems} groups={paletteGroups} value={settings.foreground} onChange={(value) => update('foreground', value)} />
            <LabSelect label="Cor de fundo" items={paletteItems} groups={paletteGroups} value={settings.background} onChange={(value) => update('background', value)} />
            <div className="grid grid-cols-2 gap-4">
              {(Object.keys(typographyFields) as TypographyField[]).map((field) => (
                <LabSelect key={field} {...typographyFields[field]} wide={field === 'font'} value={settings[field]} onChange={(value) => update(field, value)} />
              ))}
            </div>
            <Field>
              <FieldLabel htmlFor={`${id}-sample`}>Texto da amostra</FieldLabel>
              <Textarea id={`${id}-sample`} rows={3} maxLength={360} value={text} onChange={(event) => setText(event.target.value)} />
            </Field>
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader className="items-center">
            <CardTitle><h2 id={`${id}-preview`} tabIndex={-1} className="type-title">Prévia</h2></CardTitle>
            <CardAction className="@4xl/appearance:hidden">
              <a className={buttonVariants({ variant: 'ghost', size: 'sm' })} href={`#${id}-settings`}>Voltar aos ajustes</a>
            </CardAction>
          </CardHeader>
          <CardContent className="grid gap-5">
            <div aria-hidden="true" className="flex min-h-44 items-center rounded-lg border border-border [overflow-wrap:anywhere] whitespace-pre-wrap"
              style={{
                color: `var(--${settings.foreground})`,
                backgroundColor: `var(--${settings.background})`,
                fontFamily: `var(--font-${settings.font})`,
                fontSize: size,
                fontWeight: weight,
                lineHeight: Number(settings.lineHeight),
                padding: `calc(var(--space-unit) * ${Number(settings.padding) / 4})`,
              }}>
              {text}
            </div>
            <div role="status" aria-label="Contraste da combinação" className="grid gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-2xl font-semibold tabular-nums">{ratio === undefined ? '—' : formatRatio(ratio)}</span>
                {ratio !== undefined && (
                  <Badge variant={passes ? 'success' : 'destructive'}>
                    {passes ? <Check aria-hidden="true" /> : <CircleAlert aria-hidden="true" />}
                    {passes ? 'Atende ao contraste AA' : 'Contraste insuficiente'}
                  </Badge>
                )}
              </div>
              <p className="text-muted-foreground">Mínimo {minimum.toLocaleString('pt-BR')}:1 para {largeText ? 'texto grande' : 'texto normal'}.</p>
            </div>

            {suggestions.length > 0 && (
              <div className="grid gap-2">
                <h3 className="font-semibold">Sugestões de texto para este fundo</h3>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map(({ value, ratio }) => (
                    <Button key={value} variant="outline" size="sm" onClick={() => update('foreground', value)}
                      aria-pressed={settings.foreground === value}>
                      <span aria-hidden="true" className="size-3.5 rounded-sm border border-border" style={{ backgroundColor: `var(--${value})` }} />
                      <span className="sr-only">Usar </span>
                      {value} <span className="text-muted-foreground">{formatRatio(ratio)}</span>
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle><h2 className="type-title">Combinações salvas</h2></CardTitle></CardHeader>
        <CardContent className="grid gap-4">
          <form onSubmit={savePreset} className="grid items-start gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
            <Field className="min-w-0" data-invalid={Boolean(nameError) || undefined}>
              <FieldLabel htmlFor={`${id}-preset`}>Nome da combinação</FieldLabel>
              <Input id={`${id}-preset`} maxLength={64} value={name}
                aria-invalid={Boolean(nameError) || undefined} aria-describedby={nameError ? `${id}-error` : undefined}
                onChange={(event) => {
                  setName(event.target.value)
                  setNameError('')
                }} />
              {nameError && <FieldError id={`${id}-error`}>{nameError}</FieldError>}
            </Field>
            <Button type="submit" disabled={!passes} className="justify-self-start sm:mt-6">
              <Bookmark aria-hidden="true" data-icon="inline-start" /> Salvar combinação
            </Button>
          </form>
          {ratio !== undefined && !passes && <p className="text-muted-foreground">Ajuste o contraste para salvar.</p>}
          {presets.length > 0 && (
            <ul className="grid gap-2" aria-label="Combinações deste navegador">
              {presets.map((preset) => (
                <li key={preset.name} className="flex flex-wrap items-center justify-between gap-2 border-t pt-2">
                  <div className="min-w-0 [overflow-wrap:anywhere]">
                    <p className="font-semibold">{preset.name}</p>
                    <p className="text-muted-foreground">{preset.settings.foreground} sobre {preset.settings.background} · {preset.settings.size} px</p>
                  </div>
                  <Button variant="ghost" size="sm" aria-label={`Aplicar ${preset.name}`} onClick={() => applyPreset(preset)}>Aplicar</Button>
                </li>
              ))}
            </ul>
          )}
          <p role="status" className={notice ? 'text-muted-foreground' : 'sr-only'}>{notice}</p>
        </CardContent>
      </Card>
    </div>
  )
}
