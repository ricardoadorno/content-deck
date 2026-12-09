import { createElement, useId, useState } from 'react'
import { Link2 } from 'lucide-react'
import { FieldExamples, SelectExamples } from '../component-showcase'
import { Checkbox } from '#components/ui/checkbox'
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from '#components/ui/combobox'
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from '#components/ui/field'
import { Input } from '#components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupInput } from '#components/ui/input-group'
import { Label } from '#components/ui/label'
import { RadioGroup, RadioGroupItem } from '#components/ui/radio-group'
import { Slider } from '#components/ui/slider'
import { Switch } from '#components/ui/switch'
import { Textarea } from '#components/ui/textarea'
import { DemoSurface } from './demo-surface'
import type { CategoryDemos } from './catalog-registry'

function InputDemo() {
  const id = useId()
  return (
    <FieldGroup className="grid sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor={id}>Nome do projeto</FieldLabel>
        <Input id={id} placeholder="Ex.: Atlas de interfaces" />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${id}-code`}>Identificador</FieldLabel>
        <Input id={`${id}-code`} readOnly value="HIN-18" />
      </Field>
    </FieldGroup>
  )
}

function LabelDemo() {
  const id = useId()
  return (
    <Field className="max-w-md">
      <Label htmlFor={id}>Pessoa responsável</Label>
      <Input id={id} autoComplete="name" />
    </Field>
  )
}

function TextareaDemo() {
  const id = useId()
  return (
    <Field>
      <FieldLabel htmlFor={id}>Resumo do projeto</FieldLabel>
      <Textarea id={id} rows={4} aria-describedby={`${id}-hint`} defaultValue="Inventário de aplicações da marca e registros de decisões de interface." />
      <FieldDescription id={`${id}-hint`}>Compartilhe o objetivo e a etapa atual.</FieldDescription>
    </Field>
  )
}

function InputGroupDemo() {
  const id = useId()
  return (
    <Field className="max-w-md">
      <FieldLabel htmlFor={id}>URL da referência</FieldLabel>
      <InputGroup>
        <InputGroupInput id={id} type="url" placeholder="https://exemplo.com/referencia" />
        <InputGroupAddon><Link2 aria-hidden="true" /></InputGroupAddon>
      </InputGroup>
    </Field>
  )
}

const teams = ['Design de produto', 'Pesquisa', 'Infraestrutura e operações', 'Design de marca']

function ComboboxDemo() {
  const id = useId()
  return (
    <Field className="max-w-md">
      <FieldLabel id={`${id}-label`} htmlFor={id}>Equipe responsável</FieldLabel>
      <Combobox items={teams}>
        <ComboboxInput id={id} placeholder="Busque uma equipe" showClear />
        <ComboboxContent>
          <ComboboxEmpty>Nenhuma equipe encontrada.</ComboboxEmpty>
          <ComboboxList aria-labelledby={`${id}-label`}>{(team: string) => <ComboboxItem key={team} value={team}>{team}</ComboboxItem>}</ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  )
}

function CheckboxDemo() {
  const id = useId()
  const [brief, setBrief] = useState(true)
  const [research, setResearch] = useState(false)
  return (
    <FieldSet className="max-w-md">
      <FieldLegend variant="label">Materiais da entrega</FieldLegend>
      <FieldGroup className="gap-3">
        <Field orientation="horizontal">
          <Checkbox id={id} checked={brief && research} indeterminate={brief !== research}
            onCheckedChange={(checked) => { setBrief(checked); setResearch(checked) }} />
          <FieldLabel htmlFor={id}>Selecionar materiais disponíveis</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id={`${id}-brief`} checked={brief} onCheckedChange={setBrief} />
          <FieldLabel htmlFor={`${id}-brief`} className="font-normal">Resumo do projeto</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id={`${id}-research`} checked={research} onCheckedChange={setResearch} />
          <FieldLabel htmlFor={`${id}-research`} className="font-normal">Relatório de pesquisa</FieldLabel>
        </Field>
        <Field orientation="horizontal" data-disabled>
          <Checkbox id={`${id}-review`} disabled />
          <FieldLabel htmlFor={`${id}-review`} className="font-normal">Parecer final</FieldLabel>
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}

function RadioDemo() {
  const id = useId()
  return (
    <FieldSet className="max-w-md">
      <FieldLegend id={id} variant="label">Visibilidade do projeto</FieldLegend>
      <RadioGroup defaultValue="team" aria-labelledby={id}>
        <Field orientation="horizontal">
          <RadioGroupItem id={`${id}-team`} value="team" />
          <FieldLabel htmlFor={`${id}-team`} className="font-normal">Pessoas da equipe</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem id={`${id}-private`} value="private" />
          <FieldLabel htmlFor={`${id}-private`} className="font-normal">Somente convidados</FieldLabel>
        </Field>
      </RadioGroup>
    </FieldSet>
  )
}

function SwitchDemo() {
  const id = useId()
  return (
    <Field orientation="horizontal" className="max-w-md">
      <FieldLabel htmlFor={id}>Notificações do projeto</FieldLabel>
      <Switch id={id} defaultChecked />
    </Field>
  )
}

function SliderDemo() {
  const [value, setValue] = useState(20)
  return (
    <Field className="max-w-md">
      <div className="flex flex-wrap justify-between gap-2">
        <p className="text-sm font-medium">Limite de projetos ativos</p>
        <span className="tabular-nums text-muted-foreground" aria-hidden="true">{value} projetos</span>
      </div>
      <Slider value={value} min={5} max={50} step={5}
        getAriaLabel={() => 'Limite de projetos ativos'}
        getAriaValueText={(_, currentValue) => `${currentValue} projetos`}
        onValueChange={(next) => { if (typeof next === 'number') setValue(next) }} />
    </Field>
  )
}

const demos = {
  field: () => <DemoSurface><FieldExamples /></DemoSurface>,
  label: () => <DemoSurface><LabelDemo /></DemoSurface>,
  input: () => <DemoSurface><InputDemo /></DemoSurface>,
  textarea: () => <DemoSurface><TextareaDemo /></DemoSurface>,
  'input-group': () => <DemoSurface><InputGroupDemo /></DemoSurface>,
  select: () => <DemoSurface><SelectExamples /></DemoSurface>,
  combobox: () => <DemoSurface><ComboboxDemo /></DemoSurface>,
  checkbox: () => <DemoSurface><CheckboxDemo /></DemoSurface>,
  'radio-group': () => <DemoSurface><RadioDemo /></DemoSurface>,
  switch: () => <DemoSurface><SwitchDemo /></DemoSurface>,
  slider: () => <DemoSurface><SliderDemo /></DemoSurface>,
} satisfies CategoryDemos<'formularios'>

export default function FormDemos({ entryId }: { entryId: string }) {
  return createElement(demos[entryId as keyof typeof demos])
}
