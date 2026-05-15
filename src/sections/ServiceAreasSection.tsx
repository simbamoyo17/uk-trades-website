import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { serviceAreas } from '../data/serviceAreas'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { scrollToId } from '../lib/links'

export function ServiceAreasSection() {
  const reduceMotion = usePrefersReducedMotion()

  return (
    <section id="areas" className="scroll-mt-24 bg-surface/35 py-20 lg:py-28">
      <Container>
        <SectionHeading
          kicker="Service areas"
          title="Hyper-local coverage with national programme discipline."
          description="Towns and regions are defined in `src/data/serviceAreas.ts` — ideal for local SEO landing pages and Google Business Profile alignment."
          action={
            <Button
              type="button"
              variant="secondary"
              onClick={() => scrollToId('contact')}
            >
              Check availability
            </Button>
          }
        />

        <div className="mt-4 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {serviceAreas.map((group, index) => (
            <motion.div
              key={group.region}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ delay: index * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-border-strong bg-gradient-to-b from-surface to-surface-2/80 p-6 shadow-card"
            >
              <div className="flex items-center gap-2 text-accent">
                <MapPin className="h-5 w-5" strokeWidth={1.75} />
                <h3 className="font-display text-lg font-semibold text-foreground">{group.region}</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.towns.map((town) => (
                  <span
                    key={town}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-foreground/90"
                  >
                    {town}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
