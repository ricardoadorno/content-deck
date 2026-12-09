import { CircleAlert, SearchX, FolderOpen } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '#components/ui/alert'
import { Button } from '#components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '#components/ui/empty'
import { Skeleton } from '#components/ui/skeleton'

type ListFeedbackProps =
  | { state: 'loading'; title: string }
  | { state: 'error' | 'no-results'; title: string; description: string; actionLabel: string; onAction: () => void }
  | { state: 'empty'; title: string; description: string; actionLabel: string; onAction: () => void; illustration?: 'collection' | 'folder' }

function CollectionIllustration() {
  return (
    <span aria-hidden="true" className="relative block h-16 w-20 text-primary">
      <span className="absolute inset-x-1 bottom-1 h-9 rounded-b-card border-[3px] border-current border-t-0" />
      <span className="absolute left-2 top-4 size-3 rounded-full bg-current" />
      <span className="absolute left-8 top-1 h-10 w-7 rotate-12 rounded-md border-[3px] border-current bg-background" />
    </span>
  )
}

export function ListFeedback(props: ListFeedbackProps) {
  if (props.state === 'loading') {
    return (
      <div className="flex flex-col gap-3 p-4" role="status" aria-busy="true">
        <span className="sr-only">{props.title}</span>
        {[0, 1, 2].map((row) => <Skeleton className="h-12 w-full" key={row} />)}
      </div>
    )
  }
  if (props.state === 'error') {
    return (
      <Alert variant="destructive">
        <CircleAlert aria-hidden="true" />
        <AlertTitle>{props.title}</AlertTitle>
        <AlertDescription>
          <p>{props.description}</p>
          <Button variant="outline" size="sm" onClick={props.onAction}>{props.actionLabel}</Button>
        </AlertDescription>
      </Alert>
    )
  }
  return (
    <Empty>
      <EmptyHeader>
        {props.state === 'no-results' ? (
          <EmptyMedia variant="icon"><SearchX aria-hidden="true" /></EmptyMedia>
        ) : props.state === 'empty' && props.illustration === 'folder' ? (
          <EmptyMedia variant="icon"><FolderOpen aria-hidden="true" /></EmptyMedia>
        ) : (
          <EmptyMedia><CollectionIllustration /></EmptyMedia>
        )}
        <EmptyTitle>{props.title}</EmptyTitle>
        <EmptyDescription>{props.description}</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" onClick={props.onAction}>{props.actionLabel}</Button>
      </EmptyContent>
    </Empty>
  )
}
