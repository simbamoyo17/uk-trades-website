/**
 * Central business configuration — edit this file to rebrand the template.
 * Phone numbers: use E.164 for `phoneTel` and `whatsapp` (digits only, no + in whatsapp field).
 */

export type SiteStat = {
  value: number
  suffix: string
  label: string
  /** Number of decimal places for animated display */
  decimals?: number
}

export const siteConfig = {
  siteName: 'Sterling Meridian',
  legalName: 'Sterling Meridian Property Services Ltd',
  siteUrl: 'https://www.sterlingmeridian.example',
  locale: 'en_GB',

  title:
    'Sterling Meridian | Premium Electrical, Plumbing & Property Care Across the UK',
  description:
    'Award-calibre electricians, plumbers, heating engineers and property specialists. Rapid response, transparent pricing, and workmanship you can stake your reputation on.',

  /** Open Graph / social preview (1200×630 recommended) */
  ogImageUrl:
    'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&h=630&q=80',

  phoneDisplay: '0800 774 291',
  phoneTel: '+44800774291',
  email: 'projects@sterlingmeridian.example',
  /** WhatsApp: country code + number, no symbols */
  whatsapp: '447700900321',

  address: {
    line1: 'Unit 4b, Meridian Works',
    line2: 'Riverside Trade Park',
    city: 'Leeds',
    region: 'West Yorkshire',
    postcode: 'LS10 1DU',
    country: 'United Kingdom',
  },

  /** Google Maps embed URL (replace with your own iframe src) */
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d18850.0!2d-1.5491!3d53.8008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48795bd0e9e0b0b1%3A0x0!2zNTPCsDQ4JzAzLjAiTiAxwrAzMicxNi43Ilc!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk',

  emergencyLabel: '24/7 emergency line',
  showHeroVideo: false,
  /** Optional muted background clip — leave empty to disable */
  heroVideoUrl: '',

  heroImageUrl:
    'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=2400&q=80',

  hero: {
    headlineLead: 'Craftsmanship that keeps',
    headlineAccent: 'Britain running.',
    subheadline:
      'Electrical, plumbing, heating and fabric care — delivered by vetted engineers with white-glove project communication.',
    primaryCta: 'Free quote',
    secondaryCta: 'Call now',
    emergencyCta: 'Emergency help',
  },

  trustBadges: [
    { label: 'Fully insured', detail: '£5m liability' },
    { label: 'Gas Safe registered', detail: 'Where applicable' },
    { label: 'NICEIC / Part P', detail: 'Certified installs' },
    { label: '12-month guarantee', detail: 'On all labour' },
  ],

  businessHours: [
    { day: 'Monday – Friday', hours: '07:30 – 18:30' },
    { day: 'Saturday', hours: '08:00 – 14:00' },
    { day: 'Sunday', hours: 'Emergency call-outs only' },
  ],

  social: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    linkedin: 'https://www.linkedin.com/',
  },

  /** Floating desktop CTA */
  floatingQuote: {
    label: 'Get quote',
    showOnDesktop: true,
    showOnMobile: false,
  },

  stats: [
    { value: 18, suffix: '+', label: 'Years across the trades' },
    { value: 4200, suffix: '+', label: 'Jobs delivered on schedule' },
    { value: 98, suffix: '%', label: 'First-time fix rate' },
    { value: 4.9, suffix: '/5', label: 'Average client rating', decimals: 1 },
  ] satisfies SiteStat[],

  about: {
    kicker: 'Built for property directors & homeowners alike',
    title: 'Precision work. Plain-English updates.',
    paragraphs: [
      'Sterling Meridian began as a two-van electrical crew and evolved into a coordinated property services partner trusted by landlords, facilities teams and discerning homeowners.',
      'We operate like an in-house estates department: method statements, photographic reporting, and tidy sites as standard — whether we are rewiring a townhouse, recommissioning a plant room, or preparing a rental for market.',
    ],
  },

  nav: [
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Why us', href: '#why-us' },
    { label: 'Work', href: '#portfolio' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'Process', href: '#process' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Areas', href: '#areas' },
    { label: 'Contact', href: '#contact' },
  ],

  footerTagline:
    'National-grade standards with the accountability of a local partner.',
}

export type SiteConfig = typeof siteConfig
