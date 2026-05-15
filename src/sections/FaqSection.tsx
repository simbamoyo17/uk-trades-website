import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useId, useState } from 'react'
import { faq } from '../data/faq'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

function FaqSection() {
  const reduceMotion = usePrefersReducedMotion()
  const baseId = useId()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="scroll-mt-24 bg-surface/40 py-20 lg:py-28">
      <Container>
        <SectionHeading
          kicker="FAQ"
          title="Straight answers — before we step on site."
          description="Accordion content lives in `src/data/faq.ts` for rapid edits between trades."
        />

        <div className="mx-auto max-w-3xl divide-y divide-border rounded-3xl border border-border-strong bg-surface/70 shadow-card backdrop-blur">
          {faq.map((item, index) => {
            const isOpen = openIndex === index
            const panelId = `${baseId}-panel-${index}`
            const buttonId = `${baseId}-button-${index}`

            return (
              <div key={item.question} className="px-4 sm:px-6">
                <button
                  id={buttonId}
                  type="button"
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="font-display text-base font-semibold text-foreground sm:text-lg">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.25 }}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface-2"
                  >
                    <ChevronDown className="h-5 w-5 text-accent" strokeWidth={1.75} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm leading-relaxed text-muted">{item.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default FaqSection
