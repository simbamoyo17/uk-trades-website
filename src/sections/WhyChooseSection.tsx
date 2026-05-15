import { motion } from 'framer-motion'
import { whyChooseUs } from '../data/whyChooseUs'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { Card } from '../components/ui/Card'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

export function WhyChooseSection() {
  const reduceMotion = usePrefersReducedMotion()

  return (
    <section id="why-us" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <SectionHeading
          kicker="Why Sterling Meridian"
          title="Guarantees you can enforce — not just admire."
          description="Premium cards you can repurpose for Gas Safe renewals, insurance audits or tender packs. Edit guarantees in `src/data/whyChooseUs.ts`."
          align="center"
        />

        <div className="grid gap-5 md:grid-cols-2">
          {whyChooseUs.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ delay: index * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card className="h-full border-border-strong/70 bg-surface/70">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-dim text-accent ring-1 ring-accent/25">
                      <Icon className="h-6 w-6" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
