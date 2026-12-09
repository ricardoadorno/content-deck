import { createElement } from 'react'
import { ButtonExamples, SettingsExamples } from '../component-showcase'
import { WorkspaceActionMenu } from '#components/patterns/workspace-actions'
import { Separator } from '#components/ui/separator'
import { DemoSurface } from './demo-surface'
import type { CategoryDemos } from './catalog-registry'

const demos = {
  button: () => <DemoSurface><ButtonExamples /></DemoSurface>,
  tabs: () => <DemoSurface><SettingsExamples /></DemoSurface>,
  'dropdown-menu': () => <DemoSurface><WorkspaceActionMenu /></DemoSurface>,
  separator: () => (
    <DemoSurface>
      <div className="flex max-w-lg flex-col gap-4 text-sm">
        <p><strong>Equipe de produto</strong><br /><span className="text-muted-foreground">Responsável pela entrega e revisão.</span></p>
        <Separator />
        <p><strong>Equipe de operações</strong><br /><span className="text-muted-foreground">Responsável pela manutenção.</span></p>
      </div>
    </DemoSurface>
  ),
} satisfies CategoryDemos<'acoes'>

export default function ActionDemos({ entryId }: { entryId: string }) {
  return createElement(demos[entryId as keyof typeof demos])
}
