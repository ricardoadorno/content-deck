import type { ReactNode } from 'react'
import { Card, CardContent } from '#components/ui/card'

export function DemoSurface({ children }: { children: ReactNode }) {
  return <Card><CardContent className="min-w-0">{children}</CardContent></Card>
}
