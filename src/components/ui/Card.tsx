import type { HTMLAttributes, ReactNode } from 'react'

type CardProps = {
  children: ReactNode
  className?: string
} & HTMLAttributes<HTMLDivElement>

export function Card({ children, className = '', ...rest }: CardProps) {
  return (
    <div
      className={`rounded-3xl border border-border bg-surface/80 p-6 shadow-card backdrop-blur-sm ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
