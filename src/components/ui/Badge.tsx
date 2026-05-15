import type { ReactNode } from 'react'

type BadgeProps = {
  children: ReactNode
  className?: string
}

export function Badge({ children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-border bg-surface-2/80 px-3 py-1 text-xs font-medium text-foreground/90 backdrop-blur ${className}`}
    >
      {children}
    </span>
  )
}
