import { motion } from 'framer-motion'
import { services } from '../data/services'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { Card } from '../components/ui/Card'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

export function ServicesSection() {
  const reduceMotion = usePrefersReducedMotion()

  return (
    <section id="services" className="relative scroll-mt-24 py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <Container>
        <SectionHeading
          kicker="Capabilities"
          title="One coordinated partner for complex buildings."
          description="Swap services in `src/data/services.ts` to match your van stock — the layout scales from single-trade specialists to multi-disciplinary firms."
        />

        <div className="columns-1 gap-5 sm:columns-2 xl:columns-3">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                className="mb-5 break-inside-avoid"
                initial={{ opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ delay: reduceMotion ? 0 : index * 0.04, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.div
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -6, boxShadow: '0 30px 80px -40px rgba(45,212,191,0.35)' }
                  }
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                >
                  <Card className="group h-full border-border-strong/80 bg-gradient-to-b from-surface to-surface-2/90">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-dim text-accent ring-1 ring-accent/25 transition group-hover:shadow-glow">
                        <Icon className="h-6 w-6" strokeWidth={1.5} />
                      </div>
                      <span className="rounded-full border border-white/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                        Trade-ready
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-lg font-semibold text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>
                  </Card>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
