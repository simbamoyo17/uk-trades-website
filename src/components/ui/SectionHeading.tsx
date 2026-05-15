import type { ReactNode } from 'react'

type SectionHeadingProps = {
  kicker?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  action?: ReactNode
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
  action,
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <div className={`mb-12 flex flex-col gap-4 md:mb-16 ${alignClass}`}>
      <div className={`flex w-full flex-col gap-4 ${align === 'center' ? 'items-center' : ''}`}>
        {kicker ? (
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">{kicker}</p>
        ) : null}
        <div
          className={`flex w-full flex-col gap-4 md:flex-row md:items-end md:justify-between ${alignClass}`}
        >
          <h2 className="max-w-3xl font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
        {description ? (
          <p className="max-w-2xl text-base leading-relaxed text-muted">{description}</p>
        ) : null}
      </div>
    </div>
  )
}
