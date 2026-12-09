import type { ReactNode } from 'react'

export function FormActions({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap justify-end gap-2 sm:flex-nowrap">{children}</div>
}
