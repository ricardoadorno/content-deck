import { createElement } from 'react'
import { DialogExample } from '../component-showcase'
import { ArchiveExample } from '#components/patterns/workspace-actions'
import { Badge } from '#components/ui/badge'
import { Button } from '#components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '#components/ui/sheet'
import { DemoSurface } from './demo-surface'
import type { CategoryDemos } from './catalog-registry'

function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Abrir painel lateral</SheetTrigger>
      <SheetContent className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Atlas de interfaces</SheetTitle>
          <SheetDescription>Detalhes do projeto HIN-18.</SheetDescription>
        </SheetHeader>
        <dl className="grid gap-3 px-4 text-sm">
          <div><dt className="font-medium">Equipe</dt><dd className="text-muted-foreground">Design de produto</dd></div>
          <div><dt className="mb-1 font-medium">Status</dt><dd><Badge variant="info">Em andamento</Badge></dd></div>
        </dl>
        <SheetFooter><SheetClose render={<Button variant="outline" />}>Voltar à página</SheetClose></SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

const demos = {
  dialog: () => <DemoSurface><DialogExample /></DemoSurface>,
  'alert-dialog': () => <DemoSurface><ArchiveExample /></DemoSurface>,
  sheet: () => <DemoSurface><SheetDemo /></DemoSurface>,
} satisfies CategoryDemos<'dialogos'>

export default function OverlayDemos({ entryId }: { entryId: string }) {
  return createElement(demos[entryId as keyof typeof demos])
}
