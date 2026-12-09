import { ArrowUpRight, Check, CircleAlert, CircleHelp, Info, Plus, Search, Settings } from 'lucide-react'
import { Badge } from '#components/ui/badge'
import { Button } from '#components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#components/ui/card'
import { Input } from '#components/ui/input'
import { Label } from '#components/ui/label'
import { Separator } from '#components/ui/separator'
import { colorFamilies, colorSteps } from '#lib/color-scales'
import { useId } from 'react'
import type { CSSProperties, ReactNode } from 'react'

const brandColors = [
  { name: 'Electric Indigo', role: 'Interação', token: 'brand-indigo', ink: 'neutral-pure' },
  { name: 'Digital Jade', role: 'Exploração', token: 'brand-jade', ink: 'brand-ink' },
  { name: 'Electric Orange', role: 'Descoberta', token: 'brand-orange', ink: 'brand-ink' },
  { name: 'Midnight Ink', role: 'Estrutura', token: 'brand-ink', ink: 'brand-cloud' },
  { name: 'Warm Cloud', role: 'Respiro', token: 'brand-cloud', ink: 'brand-ink' },
]

const semanticPairs = [
  { name: 'Canvas', fill: 'background', ink: 'foreground' },
  { name: 'Superfície', fill: 'card', ink: 'card-foreground' },
  { name: 'Camada flutuante', fill: 'popover', ink: 'popover-foreground' },
  { name: 'Ação primária', fill: 'primary', ink: 'primary-foreground' },
  { name: 'Ação secundária', fill: 'secondary', ink: 'secondary-foreground' },
  { name: 'Destaque', fill: 'accent', ink: 'accent-foreground' },
  { name: 'Ênfase baixa', fill: 'muted', ink: 'muted-foreground' },
  { name: 'Sucesso', fill: 'success', ink: 'success-foreground' },
  { name: 'Aviso', fill: 'warning', ink: 'warning-foreground' },
  { name: 'Informação', fill: 'info', ink: 'info-foreground' },
  { name: 'Erro', fill: 'error-surface', ink: 'error-text' },
  { name: 'Exploração', fill: 'explore', ink: 'explore-foreground' },
  { name: 'Descoberta', fill: 'discover', ink: 'discover-foreground' },
]

function colorPair(fill: string, ink: string): CSSProperties {
  return { backgroundColor: `var(--${fill})`, color: `var(--${ink})` }
}

export function Specimen({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle><h3 className="type-title">{title}</h3></CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}

export function Colors() {
  const id = useId()

  return (
    <div className="@container flex flex-col gap-6">
      <ul aria-label="Paleta da marca" className="grid gap-2 @md:grid-cols-3 @4xl:grid-cols-5">
        {brandColors.map(({ name, role, token, ink }) => (
          <li key={token} data-color-pair={token} className="flex min-h-27 flex-col justify-end rounded-lg border border-border p-3" style={colorPair(token, ink)}>
            <span className="text-sm font-semibold">{name}</span>
            <span className="text-xs">{role}</span>
            <code className="mt-2 text-xs">--{token}</code>
          </li>
        ))}
      </ul>
      <Separator />
      <div className="grid gap-3">
        <h4 className="type-title">Escalas tonais</h4>
        <dl className="divide-y divide-border">
          {colorFamilies.map(({ name, token }) => (
            <div key={token} className="grid gap-2 py-3 first:pt-0 last:pb-0 @4xl:grid-cols-[10rem_minmax(0,1fr)] @4xl:items-center">
              <dt id={`${id}-${token}`} className="text-sm font-semibold">
                {name}
                <code className="block text-xs font-normal text-muted-foreground">--{token}-*</code>
              </dt>
              <dd className="@container">
                <ul aria-labelledby={`${id}-${token}`} className="grid grid-cols-6 gap-1.5 text-center @xl:grid-cols-11">
                  {colorSteps.map((step) => (
                    <li key={step}>
                      <span className="block h-8 rounded-md border border-border @xl:h-10" aria-hidden="true"
                        style={{ backgroundColor: `var(--${token}-${step})` }} />
                      <code className="text-xs tabular-nums">{step}</code>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <Separator />
      <div className="grid gap-3">
        <h4 id={`${id}-semantic`} className="type-title">Pares semânticos</h4>
        <ul aria-labelledby={`${id}-semantic`} className="grid grid-cols-2 gap-2 @xl:grid-cols-4">
          {semanticPairs.map(({ name, fill, ink }) => (
            <li key={fill} data-color-pair={fill} className="min-w-0 rounded-lg border border-border p-3" style={colorPair(fill, ink)}>
              <p className="text-sm font-semibold">{name}</p>
              <code className="block text-xs [overflow-wrap:anywhere]">--{fill}</code>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function Typography() {
  return (
    <div className="flex min-w-0 flex-col gap-5">
      <div><p className="type-heading break-words">Curiosidade em movimento</p><p className="mt-2 text-sm text-muted-foreground">Bricolage Grotesque · títulos</p></div>
      <Separator />
      <div>
        <p className="max-w-prose leading-relaxed">Cada projeto reúne referências, decisões e entregas em um espaço comum. Busque pelo nome ou filtre pelo status para encontrar o que precisa.</p>
        <p className="mt-2 text-sm text-muted-foreground">Inter · corpo, rótulos e legendas</p>
        <p className="mt-3 font-mono text-sm tabular-nums">0123456789 / R$ 1.280,50</p>
      </div>
    </div>
  )
}

export function Spacing() {
  return (
    <ul aria-label="Escala de espaçamento" className="flex flex-col gap-2.5">
      {[1, 2, 3, 4, 6, 8, 12].map((step) => (
        <li key={step} className="flex items-center gap-3">
          <code className="w-14 text-xs">{step * 4} px</code>
          <span aria-hidden="true" className="h-2 rounded-sm bg-primary" style={{ width: `calc(var(--space-unit) * ${step})` }} />
        </li>
      ))}
    </ul>
  )
}

export function Geometry() {
  const id = useId()
  return (
    <div className="flex flex-wrap items-end gap-4">
      <div className="flex min-w-0 flex-1 basis-40 flex-col gap-2">
        <Label htmlFor={id}>Campo com limite interativo</Label>
        <Input id={id} readOnly value="Raio de controle · 8 px" />
      </div>
      <div className="rounded-card border bg-card px-4 py-3 text-sm shadow-surface">Cartão · 12 px</div>
      <div className="rounded-dialog bg-popover px-4 py-3 text-sm shadow-overlay ring-1 ring-border">Diálogo · 18 px</div>
    </div>
  )
}

export function Iconography() {
  const examples = [{ name: 'Criar', Icon: Plus }, { name: 'Buscar', Icon: Search }, { name: 'Configurar', Icon: Settings }, { name: 'Abrir', Icon: ArrowUpRight }]
  return (
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {examples.map(({ name, Icon }) => (
        <li key={name} className="flex flex-col items-center gap-2 rounded-lg border bg-muted px-2 py-4 text-sm">
          <Icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
          {name}
        </li>
      ))}
    </ul>
  )
}

export function Interaction() {
  return (
    <div className="flex flex-col items-start gap-4">
      <p className="text-sm text-muted-foreground">Use Tab para ver o foco, mantenha a ação pressionada para ver a resposta e altere a preferência de movimento no sistema.</p>
      <div className="flex flex-wrap gap-2">
        <Button>Ação primária</Button>
        <Button variant="outline">Ação secundária</Button>
        <Button disabled>Indisponível</Button>
      </div>
      <div className="flex flex-wrap gap-2">
        <Badge variant="success"><Check aria-hidden="true" data-icon="inline-start" />Concluído</Badge>
        <Badge variant="warning"><CircleHelp aria-hidden="true" data-icon="inline-start" />Aguardando revisão</Badge>
        <Badge variant="destructive"><CircleAlert aria-hidden="true" data-icon="inline-start" />Falhou</Badge>
        <Badge variant="info"><Info aria-hidden="true" data-icon="inline-start" />Em andamento</Badge>
      </div>
    </div>
  )
}

export function Foundations() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="md:col-span-2"><Specimen title="Cor" description="Cores de marca, escalas tonais e pares semânticos para os dois temas."><Colors /></Specimen></div>
      <Specimen title="Tipografia"><Typography /></Specimen>
      <Specimen title="Espaçamento" description="Módulos de 4 px."><Spacing /></Specimen>
      <Specimen title="Geometria"><Geometry /></Specimen>
      <Specimen title="Iconografia" description="Lucide, traço uniforme e rótulo para ações essenciais."><Iconography /></Specimen>
      <div className="md:col-span-2"><Specimen title="Interação"><Interaction /></Specimen></div>
    </div>
  )
}
