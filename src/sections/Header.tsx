import { motion, useScroll, useTransform } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import { useState } from 'react'
import { siteConfig } from '../data/siteConfig'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { scrollToId } from '../lib/links'

export function Header() {
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  const headerBg = useTransform(scrollY, [0, 80], ['rgba(5,6,8,0.55)', 'rgba(5,6,8,0.92)'])

  return (
    <motion.header
      style={{ backgroundColor: headerBg }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/5 backdrop-blur-xl"
    >
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <a href="#" className="group flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-accent/15 ring-1 ring-accent/30 transition group-hover:bg-accent/25">
            <span className="font-display text-sm font-bold text-accent">SM</span>
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-sm font-semibold tracking-tight text-foreground">
              {siteConfig.siteName}
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
              Property services
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-muted lg:flex">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${siteConfig.phoneTel}`}
            className="inline-flex items-center gap-2 rounded-2xl border border-border px-3 py-2 text-xs font-semibold text-foreground transition hover:border-border-strong"
          >
            <Phone className="h-4 w-4 text-accent" strokeWidth={1.75} />
            {siteConfig.phoneDisplay}
          </a>
          <Button
            type="button"
            className="px-4 py-2 text-xs"
            onClick={() => scrollToId('contact')}
          >
            {siteConfig.hero.primaryCta}
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border text-foreground lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-white/5 bg-canvas/95 px-4 pb-6 pt-2 backdrop-blur-xl lg:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-2">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-2xl px-3 py-3 text-sm font-medium text-foreground/90 hover:bg-white/5"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={`tel:${siteConfig.phoneTel}`}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground"
              onClick={() => setOpen(false)}
            >
              <Phone className="h-4 w-4" strokeWidth={1.75} />
              Call {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      ) : null}
    </motion.header>
  )
}
