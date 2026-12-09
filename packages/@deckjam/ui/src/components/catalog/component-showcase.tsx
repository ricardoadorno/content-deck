import { lazy, Suspense, useId } from 'react'
import { CircleAlert, Info, Plus } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '#components/ui/alert'
import { Badge } from '#components/ui/badge'
import { Button } from '#components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '#components/ui/card'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '#components/ui/dialog'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '#components/ui/field'
import { Input } from '#components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '#components/ui/select'
import { Switch } from '#components/ui/switch'
import { CompletionCard, DeliveryMetricCard } from '#components/patterns/delivery-cards'
import { NotificationExamples } from '#components/patterns/notification-examples'
import { Separator } from '#components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '#components/ui/tabs'
import { ListFeedback } from '#components/patterns/list-feedback'
import { featuredDelivery, sampleDeliveries } from './delivery-samples'

const ActivityCharts = lazy(() => import('#components/patterns/activity-charts'))
const WorkspaceForm = lazy(() => import('#components/patterns/workspace-form').then(({ WorkspaceForm }) => ({ default: WorkspaceForm })))
const DeliveryTable = lazy(() => import('#components/patterns/delivery-table').then(({ DeliveryTable }) => ({ default: DeliveryTable })))
const ArchiveExample = lazy(() => import('#components/patterns/workspace-actions').then(({ ArchiveExample }) => ({ default: ArchiveExample })))
const WorkspaceActionMenu = lazy(() => import('#components/patterns/workspace-actions').then(({ WorkspaceActionMenu }) => ({ default: WorkspaceActionMenu })))

const channels = [
  { value: 'design', label: 'Design' },
  { value: 'research', label: 'Pesquisa com usuários' },
  { value: 'systems', label: 'Infraestrutura, operações e sistemas internos' },
]

export function ButtonExamples() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button><Plus aria-hidden="true" data-icon="inline-start" /> Criar</Button>
      <Button variant="outline">Cancelar</Button>
      <Button variant="secondary">Prévia</Button>
      <Button variant="destructive">Excluir</Button>
      <Button disabled>Indisponível</Button>
    </div>
  )
}

export function FieldExamples() {
  const id = useId()
  return (
    <FieldGroup className="grid sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor={`${id}-default`}>Nome</FieldLabel>
        <Input id={`${id}-default`} placeholder="Ex.: Joana Lima" />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${id}-filled`}>Equipe</FieldLabel>
        <Input id={`${id}-filled`} defaultValue="Design de produto" />
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor={`${id}-invalid`}>E-mail</FieldLabel>
        <Input id={`${id}-invalid`} type="email" defaultValue="joana@" aria-invalid aria-describedby={`${id}-error`} />
        <FieldError id={`${id}-error`}>Informe um e-mail válido.</FieldError>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor={`${id}-disabled`}>Identificador</FieldLabel>
        <Input id={`${id}-disabled`} defaultValue="PRJ-024" disabled aria-describedby={`${id}-hint`} />
        <FieldDescription id={`${id}-hint`}>Gerado na criação do projeto.</FieldDescription>
      </Field>
    </FieldGroup>
  )
}

export function SelectExamples() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {[{ label: 'Canal', value: null }, { label: 'Canal atual', value: 'design' }, { label: 'Canal bloqueado', value: 'design', disabled: true }].map(({ label, value, disabled }) => (
        <Select key={label} items={channels} defaultValue={value} disabled={disabled}>
          <SelectTrigger aria-label={label} className="w-full min-w-0"><SelectValue placeholder="Selecione um canal" /></SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            <SelectGroup>{channels.map((item) => <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>)}</SelectGroup>
          </SelectContent>
        </Select>
      ))}
    </div>
  )
}

export function DialogExample() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Ver detalhes</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Detalhes do espaço</DialogTitle>
          <DialogDescription>O espaço concentra as referências compartilhadas e os projetos usados nos estudos de interface.</DialogDescription>
        </DialogHeader>
        <DialogFooter><DialogClose render={<Button />}>Entendi</DialogClose></DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function FeedbackExamples() {
  return (
    <div className="flex flex-col gap-3">
      <Alert variant="info" role="note">
        <Info aria-hidden="true" />
        <AlertTitle>Acesso atualizado</AlertTitle>
        <AlertDescription>O projeto está disponível para sua equipe.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <CircleAlert aria-hidden="true" />
        <AlertTitle>Não foi possível salvar</AlertTitle>
        <AlertDescription>Confira a conexão e tente novamente.</AlertDescription>
      </Alert>
      <div className="flex flex-wrap gap-2">
        <Badge variant="success">Sincronizado</Badge>
        <Badge variant="warning">Revisão pendente</Badge>
        <Badge variant="info">Em andamento</Badge>
        <Badge variant="destructive">Erro de sincronização</Badge>
      </div>
    </div>
  )
}

export function SettingsExamples() {
  const id = useId()
  return (
    <Tabs defaultValue="preferences" className="flex flex-col gap-3">
      <TabsList aria-label="Configurações do espaço">
        <TabsTrigger value="preferences">Preferências</TabsTrigger>
        <TabsTrigger value="activity">Atividade</TabsTrigger>
      </TabsList>
      <TabsContent value="preferences">
        <Field orientation="horizontal">
          <FieldLabel htmlFor={id}>Notificações do projeto</FieldLabel>
          <Switch id={id} defaultChecked />
        </Field>
      </TabsContent>
      <TabsContent value="activity"><p className="text-sm text-muted-foreground">Nenhuma alteração recente.</p></TabsContent>
    </Tabs>
  )
}

export function CardExample() {
  return (
    <Card>
      <CardHeader><CardTitle>Atlas de interfaces</CardTitle><CardDescription>Referências do espaço de trabalho</CardDescription></CardHeader>
      <CardContent className="text-sm">A equipe reúne 12 composições no projeto.</CardContent>
      <CardFooter><Badge variant="info">Em andamento</Badge></CardFooter>
    </Card>
  )
}

export function ComponentShowcase() {
  return (
    <Tabs defaultValue="actions" className="flex min-w-0 flex-col gap-4">
      <TabsList aria-label="Categorias de componentes" className="h-auto max-w-full flex-wrap">
        <TabsTrigger value="actions">Ações</TabsTrigger>
        <TabsTrigger value="fields">Formulários</TabsTrigger>
        <TabsTrigger value="data">Dados</TabsTrigger>
        <TabsTrigger value="charts">Gráficos</TabsTrigger>
        <TabsTrigger value="overlays">Diálogos</TabsTrigger>
        <TabsTrigger value="feedback">Feedback</TabsTrigger>
        <TabsTrigger value="navigation">Navegação</TabsTrigger>
      </TabsList>
      <TabsContent value="actions"><Card><CardContent className="flex flex-col items-start gap-4"><ButtonExamples /><DialogExample /></CardContent></Card></TabsContent>

      <TabsContent value="fields" className="grid gap-4 lg:grid-cols-2 lg:items-start">
        <Suspense fallback={<ListFeedback state="loading" title="Carregando formulário" />}><WorkspaceForm /></Suspense>
        <Card>
          <CardHeader>
            <CardTitle><h3 className="type-title">Estados dos campos</h3></CardTitle>
            <CardDescription>Exemplos vazios, preenchidos, inválidos e desabilitados.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5"><FieldExamples /><SelectExamples /></CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="data" className="grid gap-4">
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-[1fr_1fr_1.65fr]">
          <DeliveryMetricCard title="Entregas cadastradas" value={sampleDeliveries.length} detail="Total no espaço de trabalho" />
          <DeliveryMetricCard title="Em andamento" value={sampleDeliveries.filter(({ stage }) => stage === 'active').length} detail="Entregas em execução" />
          <div className="col-span-2 xl:col-span-1"><CompletionCard title={featuredDelivery.title} completed={featuredDelivery.completed} total={featuredDelivery.total} /></div>
        </div>
        <Suspense fallback={<ListFeedback state="loading" title="Carregando tabela" />}>
          <DeliveryTable deliveries={sampleDeliveries} />
        </Suspense>
      </TabsContent>

      <TabsContent value="charts">
        <Suspense fallback={<ListFeedback state="loading" title="Carregando gráficos" />}><ActivityCharts /></Suspense>
      </TabsContent>

      <TabsContent value="overlays" className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle><h3 className="type-title">Diálogo informativo</h3></CardTitle>
            <CardDescription>Apresenta detalhes sem sair da página.</CardDescription></CardHeader>
          <CardContent><DialogExample /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle><h3 className="type-title">Confirmação de arquivamento</h3></CardTitle>
            <CardDescription>Confirma a ação e permite desfazê-la pela notificação.</CardDescription></CardHeader>
          <CardContent>
            <Suspense fallback={<ListFeedback state="loading" title="Carregando confirmação" />}><ArchiveExample /></Suspense>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="feedback" className="grid gap-4 md:grid-cols-2">
        <Card><CardContent className="flex flex-col gap-5"><FeedbackExamples /><ListFeedback state="loading" title="Carregando projetos" /></CardContent></Card>
        <Card>
          <CardHeader><CardTitle><h3 className="type-title">Notificações temporárias</h3></CardTitle>
            <CardDescription>Resposta breve a uma ação, com opção de fechar.</CardDescription></CardHeader>
          <CardContent><NotificationExamples /></CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="navigation" className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardContent className="flex flex-col gap-4">
            <SettingsExamples /><Separator />
            <Suspense fallback={<ListFeedback state="loading" title="Carregando menu" />}><WorkspaceActionMenu /></Suspense>
          </CardContent>
        </Card>
        <CardExample />
      </TabsContent>
    </Tabs>
  )
}
