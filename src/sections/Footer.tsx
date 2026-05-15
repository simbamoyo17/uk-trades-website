import { Phone } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { serviceAreas } from '../data/serviceAreas'
import { Container } from '../components/ui/Container'

function SocialIcon({ name }: { name: 'facebook' | 'instagram' | 'linkedin' }) {
  const common = 'h-4 w-4'
  if (name === 'facebook') {
    return (
      <svg className={common} viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M13.5 22v-8.3h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.5 1.6-1.5h1.7V4.2c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H7.5v3.2H9.5V22h4z"
        />
      </svg>
    )
  }
  if (name === 'instagram') {
    return (
      <svg className={common} viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5Zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5Zm5.8-4.3a1.2 1.2 0 1 1-1.2 1.2 1.2 1.2 0 0 1 1.2-1.2Z"
        />
      </svg>
    )
  }
  return (
    <svg className={common} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.5 3h4.5l3.2 5.6L17.4 3H21l-5.1 8.1L21 21h-4.6l-3.6-6.3L8.4 21H3l5.4-8.7L6.5 3Zm3.3 2.2-.1.2-1.2 7.6h2.1l1.2-7.8h-2Z"
      />
    </svg>
  )
}

export function Footer() {
  const flatAreas = serviceAreas.flatMap((g) => g.towns).slice(0, 12)

  return (
    <footer className="border-t border-border bg-canvas pb-28 pt-16 md:pb-16">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-display text-xl font-semibold text-foreground">{siteConfig.siteName}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{siteConfig.footerTagline}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="inline-flex items-center gap-2 rounded-2xl border border-border px-4 py-2 text-sm font-semibold text-foreground transition hover:border-accent/50"
              >
                <Phone className="h-4 w-4 text-accent" strokeWidth={1.75} />
                {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Navigate</p>
              <ul className="mt-4 space-y-2 text-sm text-foreground/85">
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="transition hover:text-accent">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Business hours</p>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {siteConfig.businessHours.map((row) => (
                  <li key={row.day} className="flex justify-between gap-4">
                    <span className="text-foreground/90">{row.day}</span>
                    <span>{row.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-border bg-surface/60 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Core service towns</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {flatAreas.join(' · ')}
            {serviceAreas.length ? ' · and coordinated nationwide programmes.' : ''}
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-border text-foreground transition hover:border-accent/50 hover:text-accent"
              aria-label="Facebook"
            >
              <SocialIcon name="facebook" />
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-border text-foreground transition hover:border-accent/50 hover:text-accent"
              aria-label="Instagram"
            >
              <SocialIcon name="instagram" />
            </a>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-border text-foreground transition hover:border-accent/50 hover:text-accent"
              aria-label="LinkedIn"
            >
              <SocialIcon name="linkedin" />
            </a>
          </div>
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} {siteConfig.legalName}. Template resale permitted. Replace legal
            entity in `siteConfig`.
          </p>
          <div className="flex gap-4 text-xs text-muted">
            <a href="#" className="hover:text-accent">
              Privacy
            </a>
            <a href="#" className="hover:text-accent">
              Terms
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
