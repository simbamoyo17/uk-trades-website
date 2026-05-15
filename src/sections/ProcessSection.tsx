import { motion } from 'framer-motion'
import { processSteps } from '../data/processSteps'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

export function ProcessSection() {
  const reduceMotion = usePrefersReducedMotion()

  return (
    <section id="process" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <SectionHeading
          kicker="How we work"
          title="A process engineered for busy site managers."
          description="Edit steps in `src/data/processSteps.ts` — ideal for onboarding clients who have been burned by vague trades."
        />

        <div className="relative">
          <div className="absolute left-[1.15rem] top-3 hidden h-[calc(100%-1.5rem)] w-px bg-gradient-to-b from-accent/60 via-border to-transparent md:left-1/2 md:block md:-translate-x-1/2" />

          <div className="grid gap-8 md:grid-cols-4 md:gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ delay: index * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-3xl border border-border-strong bg-surface/70 p-6 backdrop-blur"
              >
                <div className="flex items-center gap-3 md:flex-col md:items-start">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent text-sm font-bold text-accent-foreground shadow-glow md:mb-4">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
