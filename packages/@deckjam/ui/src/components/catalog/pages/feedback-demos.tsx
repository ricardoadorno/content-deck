import { createElement } from 'react'
import { CircleAlert, FolderOpen, Info } from 'lucide-react'
import { NotificationExamples } from '#components/patterns/notification-examples'
import { Alert, AlertDescription, AlertTitle } from '#components/ui/alert'
import { Badge } from '#components/ui/badge'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '#components/ui/empty'
import { Skeleton } from '#components/ui/skeleton'
import { DemoSurface } from './demo-surface'
import type { CategoryDemos } from './catalog-registry'

const demos = {
  alert: () => (
    <DemoSurface>
      <div className="grid gap-3">
        <Alert variant="info" role="note">
          <Info aria-hidden="true" />
          <AlertTitle>Referências atualizadas</AlertTitle>
          <AlertDescription>A equipe pode consultar a última versão.</AlertDescription>
        </Alert>
        <Alert variant="destructive" role="note">
          <CircleAlert aria-hidden="true" />
          <AlertTitle>Falha na sincronização</AlertTitle>
          <AlertDescription>As alterações locais foram preservadas.</AlertDescription>
        </Alert>
      </div>
    </DemoSurface>
  ),
  badge: () => (
    <DemoSurface>
      <div className="flex flex-wrap gap-2">
        <Badge variant="secondary">Planejado</Badge>
        <Badge variant="info">Em andamento</Badge>
        <Badge variant="warning">Em revisão</Badge>
        <Badge variant="success">Concluído</Badge>
        <Badge variant="destructive">Falhou</Badge>
      </div>
    </DemoSurface>
  ),
  empty: () => (
    <DemoSurface>
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon"><FolderOpen aria-hidden="true" /></EmptyMedia>
          <EmptyTitle>Nenhuma referência adicionada</EmptyTitle>
          <EmptyDescription>As referências vinculadas ao projeto aparecem aqui.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </DemoSurface>
  ),
  skeleton: () => (
    <DemoSurface>
      <div className="flex max-w-md items-center gap-4" role="status">
        <span className="sr-only">Carregando cartão de referência</span>
        <Skeleton className="size-12 shrink-0 rounded-full" aria-hidden="true" />
        <div className="flex flex-1 flex-col gap-2" aria-hidden="true">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
    </DemoSurface>
  ),
  toast: () => <DemoSurface><NotificationExamples /></DemoSurface>,
} satisfies CategoryDemos<'feedback'>

export default function FeedbackDemos({ entryId }: { entryId: string }) {
  return createElement(demos[entryId as keyof typeof demos])
}
