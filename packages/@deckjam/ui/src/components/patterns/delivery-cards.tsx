import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '#components/ui/card'
import { Badge } from '#components/ui/badge'
import { Progress, ProgressLabel, ProgressValue } from '#components/ui/progress'

export function DeliveryMetricCard({ title, value, detail }: { title: string; value: number; detail: string }) {
  return (
    <Card>
      <CardHeader><CardTitle><h3 className="type-title">{title}</h3></CardTitle></CardHeader>
      <CardContent><p className="type-heading tabular-nums">{value.toLocaleString('pt-BR')}</p></CardContent>
      <CardFooter className="mt-auto"><p className="text-sm text-muted-foreground">{detail}</p></CardFooter>
    </Card>
  )
}

export function CompletionCard({ title, completed, total }: { title: string; completed: number; total: number }) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0
  const status = completed === 0 ? 'Planejado' : completed >= total ? 'Concluído' : 'Em andamento'

  return (
    <Card>
      <CardHeader>
        <CardTitle><h3 className="type-title">{title}</h3></CardTitle>
        <CardDescription>Acompanhamento da entrega</CardDescription>
        <CardAction><Badge variant={status === 'Concluído' ? 'success' : status === 'Planejado' ? 'secondary' : 'info'}>{status}</Badge></CardAction>
      </CardHeader>
      <CardContent>
        <Progress value={percentage}>
          <ProgressLabel>Progresso das tarefas</ProgressLabel>
          <ProgressValue />
        </Progress>
      </CardContent>
      <CardFooter className="mt-auto"><p className="text-sm text-muted-foreground">{completed} de {total} tarefas concluídas</p></CardFooter>
    </Card>
  )
}
