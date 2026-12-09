import type { ReactNode } from 'react'

interface PageHeaderProps {
  id: string
  title: string
  description?: string
  actions?: ReactNode
}

export function PageHeader({ id, title, description, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h2 id={id} className="type-heading">{title}</h2>
        {description && <p className="mt-2 text-muted-foreground">{description}</p>}
      </div>
      {actions}
    </div>
  )
}
