import { motion } from 'framer-motion'
import { testimonials } from '../data/testimonials'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { Card } from '../components/ui/Card'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { StarRating } from '../components/ui/StarRating'

function TestimonialsSection() {
  const reduceMotion = usePrefersReducedMotion()

  return (
    <section id="testimonials" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <SectionHeading
          kicker="Client feedback"
          title="Trusted where downtime is unacceptable."
          align="center"
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ delay: index * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Card className="flex h-full flex-col border-border-strong/70 bg-gradient-to-b from-surface to-surface-2/80">
                <StarRating rating={t.rating} />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">“{t.quote}”</p>
                <div className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted">
                    {t.role} · {t.location}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default TestimonialsSection
