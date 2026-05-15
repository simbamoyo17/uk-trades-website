import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { scrollToId } from '../lib/links'

export function FloatingQuoteButton() {
  const reduceMotion = usePrefersReducedMotion()
  const { floatingQuote } = siteConfig

  if (!floatingQuote.showOnDesktop && !floatingQuote.showOnMobile) return null

  const responsiveClass =
    floatingQuote.showOnMobile && floatingQuote.showOnDesktop
      ? 'flex'
      : floatingQuote.showOnMobile && !floatingQuote.showOnDesktop
        ? 'flex md:hidden'
        : 'hidden md:flex'

  return (
    <motion.button
      type="button"
      onClick={() => scrollToId('contact')}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`${responsiveClass} fixed bottom-6 right-6 z-40 items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow-glow ring-1 ring-white/10`}
      whileHover={reduceMotion ? undefined : { scale: 1.03 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
    >
      {floatingQuote.label}
      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
    </motion.button>
  )
}
