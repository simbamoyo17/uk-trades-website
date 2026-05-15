import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Phone, ShieldCheck } from 'lucide-react'
import { useEffect } from 'react'
import { siteConfig } from '../data/siteConfig'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { OptimizedImage } from '../components/ui/OptimizedImage'
import { scrollToId } from '../lib/links'

export function HeroSection() {
  const reduceMotion = usePrefersReducedMotion()
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 })
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 })

  const parallaxX = useTransform(smoothX, [0, 1], reduceMotion ? [0, 0] : [-18, 18])
  const parallaxY = useTransform(smoothY, [0, 1], reduceMotion ? [0, 0] : [-12, 12])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth)
      mouseY.set(e.clientY / window.innerHeight)
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [mouseX, mouseY])

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden pt-16 lg:pt-[4.5rem]">
      <div className="absolute inset-0 bg-mesh" aria-hidden />
      <motion.div style={{ x: parallaxX, y: parallaxY }} className="absolute inset-0">
        <OptimizedImage
          src={siteConfig.heroImageUrl}
          alt="Qualified engineer reviewing installation quality on a UK job site"
          className="h-full w-full object-cover opacity-55"
          loading="eager"
          fetchPriority="high"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-canvas/40 via-canvas/80 to-canvas" />
      <div className="absolute inset-0 bg-radial-glow opacity-90" />

      {siteConfig.showHeroVideo && siteConfig.heroVideoUrl ? (
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-screen"
          autoPlay
          muted
          loop
          playsInline
          poster={siteConfig.heroImageUrl}
        >
          <source src={siteConfig.heroVideoUrl} type="video/mp4" />
        </video>
      ) : null}

      <Container className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-center py-16 lg:min-h-[calc(100svh-4.5rem)] lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
          <div className="flex max-w-3xl flex-col gap-8">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap gap-2"
            >
              <Badge>UK-wide project teams</Badge>
              <Badge>Same-week surveys</Badge>
            </motion.div>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.6rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-tight text-foreground"
            >
              {siteConfig.hero.headlineLead}{' '}
              <span className="text-gradient-accent">{siteConfig.hero.headlineAccent}</span>
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl text-lg leading-relaxed text-muted"
            >
              {siteConfig.hero.subheadline}
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Button
                type="button"
                className="px-7 py-3.5 text-base"
                onClick={() => scrollToId('contact')}
              >
                {siteConfig.hero.primaryCta}
              </Button>
              <Button
                type="button"
                variant="secondary"
                className="px-7 py-3.5 text-base"
                onClick={() => window.location.assign(`tel:${siteConfig.phoneTel}`)}
              >
                <Phone className="h-5 w-5 text-accent" strokeWidth={1.75} />
                {siteConfig.hero.secondaryCta}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="px-7 py-3.5 text-base ring-accent/40"
                onClick={() => window.location.assign(`tel:${siteConfig.phoneTel}`)}
              >
                {siteConfig.hero.emergencyCta}
              </Button>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-3 sm:grid-cols-2"
            >
              {siteConfig.trustBadges.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-surface/60 p-4 backdrop-blur"
                >
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.75} />
                  <div>
                    <p className="text-sm font-semibold text-foreground">{badge.label}</p>
                    <p className="text-xs text-muted">{badge.detail}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-accent/25 via-transparent to-sky-500/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-border-strong bg-surface-2/60 shadow-card backdrop-blur-xl">
              <div className="grid grid-cols-2 divide-x divide-border">
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                    Live desk
                  </p>
                  <p className="mt-3 font-display text-3xl font-semibold text-foreground">02:14</p>
                  <p className="mt-1 text-xs text-muted">Average triage to engineer dispatch</p>
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                    {siteConfig.emergencyLabel}
                  </p>
                  <p className="mt-3 font-display text-3xl font-semibold text-foreground">24/7</p>
                  <p className="mt-1 text-xs text-muted">Escalated water, power & heat loss</p>
                </div>
              </div>
              <div className="border-t border-border px-6 py-5">
                <p className="text-sm text-muted">
                  “We brief like a principal contractor — RAMS, permits and client comms handled
                  without chasing.”
                </p>
                <p className="mt-3 text-xs font-semibold text-foreground/80">Sterling Meridian PMO</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
