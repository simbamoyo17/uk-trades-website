import { motion } from 'framer-motion'
import { gallery } from '../data/gallery'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { Container } from '../components/ui/Container'
import { OptimizedImage } from '../components/ui/OptimizedImage'
import { SectionHeading } from '../components/ui/SectionHeading'

function GallerySection() {
  const reduceMotion = usePrefersReducedMotion()

  return (
    <section id="portfolio" className="scroll-mt-24 bg-surface/35 py-20 lg:py-28">
      <Container>
        <SectionHeading
          kicker="Selected work"
          title="Evidence-led delivery — from plant rooms to kerb appeal."
          description="Replace imagery in `src/data/gallery.ts`. Before/after pairs automatically render when both URLs are provided."
        />

        <motion.div className="columns-1 gap-5 md:columns-2">
          {gallery.map((item, index) => (
            <motion.article
              key={item.id}
              className="group mb-5 break-inside-avoid"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ delay: index * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className={`relative overflow-hidden rounded-3xl border border-border-strong bg-surface-2 shadow-card ${item.aspectClass ?? 'aspect-[4/5]'}`}
              >
                <OptimizedImage
                  src={item.imageUrl}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                />
                <motion.div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-canvas/20 to-transparent opacity-90 transition group-hover:opacity-95" />
                <motion.div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{item.caption}</p>
                </motion.div>
              </motion.div>

              {item.beforeUrl && item.afterUrl ? (
                <motion.div className="mt-4 grid grid-cols-2 gap-3">
                  {(['before', 'after'] as const).map((phase) => {
                    const src = phase === 'before' ? item.beforeUrl! : item.afterUrl!
                    return (
                      <motion.div
                        key={phase}
                        className="overflow-hidden rounded-2xl border border-border bg-surface-2"
                      >
                        <p className="border-b border-border bg-surface-2 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                          {phase === 'before' ? 'Before' : 'After'}
                        </p>
                        <motion.div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
                          <OptimizedImage
                            src={src}
                            alt={`${item.title} ${phase}`}
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                        </motion.div>
                      </motion.div>
                    )
                  })}
                </motion.div>
              ) : null}
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}

export default GallerySection
