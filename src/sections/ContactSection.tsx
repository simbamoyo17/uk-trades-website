import { motion } from 'framer-motion'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { siteConfig } from '../data/siteConfig'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { getWhatsAppHref } from '../lib/links'

const inputClass =
  'w-full rounded-2xl border border-border bg-surface/80 px-4 py-3 text-sm text-foreground outline-none ring-0 transition placeholder:text-muted/70 focus:border-accent/60 focus:ring-2 focus:ring-accent/25'

export function ContactSection() {
  const reduceMotion = usePrefersReducedMotion()
  const [status, setStatus] = useState<'idle' | 'sent'>('idle')
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    postcode: '',
    message: '',
    consent: false,
  })

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.consent) {
      window.alert('Please confirm you are happy for us to contact you about this enquiry.')
      return
    }

    const subject = encodeURIComponent(`Website enquiry from ${form.name || 'client'}`)
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Phone: ${form.phone}`,
        `Email: ${form.email}`,
        `Postcode: ${form.postcode}`,
        '',
        form.message,
      ].join('\n'),
    )

    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`
    setStatus('sent')
  }

  return (
    <section id="contact" className="scroll-mt-24 py-20 lg:pb-32 lg:pt-24">
      <Container>
        <SectionHeading
          kicker="Contact"
          title="Tell us what needs solving — we will route the right lead engineer."
          description="Swap contact details in `src/data/siteConfig.ts`. The map iframe uses `mapEmbedUrl` for instant Google Maps embedding."
        />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <motion.form
            onSubmit={onSubmit}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl border border-border-strong bg-surface/70 p-6 shadow-card backdrop-blur sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Full name
                <input
                  required
                  className={inputClass}
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Alex Mercer"
                  autoComplete="name"
                />
              </label>
              <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Phone
                <input
                  required
                  className={inputClass}
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  placeholder="07xxx xxxxxx"
                  inputMode="tel"
                  autoComplete="tel"
                />
              </label>
              <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted sm:col-span-2">
                Email
                <input
                  required
                  type="email"
                  className={inputClass}
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@company.co.uk"
                  autoComplete="email"
                />
              </label>
              <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted sm:col-span-2">
                Site postcode
                <input
                  required
                  className={inputClass}
                  value={form.postcode}
                  onChange={(e) => setForm((f) => ({ ...f, postcode: e.target.value }))}
                  placeholder="LS10 1DU"
                  autoComplete="postal-code"
                />
              </label>
              <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted sm:col-span-2">
                Project outline
                <textarea
                  required
                  rows={5}
                  className={`${inputClass} min-h-[140px] resize-y`}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Scope, access constraints, photos if relevant…"
                />
              </label>
            </div>

            <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-muted">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked }))}
                className="mt-1 h-4 w-4 rounded border-border text-accent focus:ring-accent/40"
              />
              <span>
                I am happy for {siteConfig.siteName} to contact me regarding this enquiry and related
                services.
              </span>
            </label>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button type="submit" className="px-8 py-3.5 text-base">
                Email your enquiry
              </Button>
              {status === 'sent' ? (
                <p className="text-sm text-accent">Your mail client should open momentarily.</p>
              ) : (
                <p className="text-sm text-muted">Prefer instant answers? Use the buttons opposite.</p>
              )}
            </div>
          </motion.form>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="flex items-center gap-3 rounded-3xl border border-border-strong bg-surface-2/80 p-4 transition hover:border-accent/40"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-dim text-accent">
                  <Phone className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Call</p>
                  <p className="text-sm font-semibold text-foreground">{siteConfig.phoneDisplay}</p>
                </div>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 rounded-3xl border border-border-strong bg-surface-2/80 p-4 transition hover:border-accent/40"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-dim text-accent">
                  <Mail className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Email</p>
                  <p className="break-all text-sm font-semibold text-foreground">{siteConfig.email}</p>
                </div>
              </a>
              <a
                href={getWhatsAppHref(siteConfig.whatsapp)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-3xl border border-border-strong bg-surface-2/80 p-4 transition hover:border-accent/40 sm:col-span-2"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-dim text-accent">
                  <MessageCircle className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">WhatsApp</p>
                  <p className="text-sm font-semibold text-foreground">Message the operations desk</p>
                </div>
              </a>
            </div>

            <div className="overflow-hidden rounded-3xl border border-border-strong bg-surface-2/60 shadow-card">
              <div className="flex items-center gap-2 border-b border-border px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                <MapPin className="h-4 w-4 text-accent" strokeWidth={1.75} />
                HQ & logistics
              </div>
              <div className="aspect-[16/11] w-full">
                <iframe
                  title="Sterling Meridian office map"
                  src={siteConfig.mapEmbedUrl}
                  className="h-full w-full border-0 grayscale contrast-125 opacity-95"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="space-y-1 px-4 py-4 text-sm text-muted">
                <p className="font-medium text-foreground">{siteConfig.address.line1}</p>
                {siteConfig.address.line2 ? <p>{siteConfig.address.line2}</p> : null}
                <p>
                  {siteConfig.address.city}, {siteConfig.address.postcode}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
