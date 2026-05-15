import { motion } from 'framer-motion'
import { useRef } from 'react'
import { siteConfig } from '../data/siteConfig'
import { useAnimatedCounter } from '../hooks/useAnimatedCounter'
import { useInViewOnce } from '../hooks/useInViewOnce'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { Badge } from '../components/ui/Badge'
import { Container } from '../components/ui/Container'

function StatTile({
  value,
  suffix,
  label,
  decimals,
  active,
}: {
  value: number
  suffix: string
  label: string
  decimals?: number
  active: boolean
}) {
  const animated = useAnimatedCounter(value, active)
  const decimalsCount = decimals ?? 0
  const display =
    decimalsCount > 0
      ? animated.toFixed(decimalsCount)
      : String(Math.round(animated))

  return (
    <div className="rounded-3xl border border-border bg-surface-2/70 p-6 shadow-card backdrop-blur">
      <p className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        {display}
        <span className="text-accent">{suffix}</span>
      </p>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </div>
  )
}

export function AboutSection() {
  const reduceMotion = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const active = useInViewOnce(ref)

  return (
    <section id="about" className="scroll-mt-24 bg-surface/40 py-20 lg:py-28">
      <Container>
        <div ref={ref} className="grid gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <Badge>{siteConfig.about.kicker}</Badge>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {siteConfig.about.title}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              {siteConfig.about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {siteConfig.stats.map((stat) => (
              <StatTile
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                decimals={stat.decimals}
                active={active}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
