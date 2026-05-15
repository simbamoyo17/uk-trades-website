import { MessageCircle, Phone, Quote } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { getWhatsAppHref, scrollToId } from '../lib/links'

export function StickyMobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-canvas/90 px-3 py-3 backdrop-blur-xl md:hidden pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-2">
        <a
          href={`tel:${siteConfig.phoneTel}`}
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-surface-2 px-3 py-3 text-xs font-semibold text-foreground ring-1 ring-border"
        >
          <Phone className="h-4 w-4 text-accent" strokeWidth={1.75} />
          Call
        </a>
        <a
          href={getWhatsAppHref(siteConfig.whatsapp)}
          target="_blank"
          rel="noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-surface-2 px-3 py-3 text-xs font-semibold text-foreground ring-1 ring-border"
        >
          <MessageCircle className="h-4 w-4 text-accent" strokeWidth={1.75} />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => scrollToId('contact')}
          className="flex flex-[1.15] items-center justify-center gap-2 rounded-2xl bg-accent px-3 py-3 text-xs font-semibold text-accent-foreground shadow-glow"
        >
          <Quote className="h-4 w-4" strokeWidth={1.75} />
          Free quote
        </button>
      </div>
    </div>
  )
}
