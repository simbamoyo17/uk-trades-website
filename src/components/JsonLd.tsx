import { useMemo } from 'react'
import { siteConfig } from '../data/siteConfig'

export function JsonLd() {
  const structuredData = useMemo(() => {
    const sameAs = [
      siteConfig.social.facebook,
      siteConfig.social.instagram,
      siteConfig.social.linkedin,
    ].filter(Boolean)

    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${siteConfig.siteUrl}/#website`,
          url: siteConfig.siteUrl,
          name: siteConfig.siteName,
          description: siteConfig.description,
          inLanguage: siteConfig.locale,
          publisher: { '@id': `${siteConfig.siteUrl}/#business` },
        },
        {
          '@type': 'HomeAndConstructionBusiness',
          '@id': `${siteConfig.siteUrl}/#business`,
          name: siteConfig.legalName,
          url: siteConfig.siteUrl,
          image: siteConfig.ogImageUrl,
          telephone: siteConfig.phoneTel,
          email: siteConfig.email,
          address: {
            '@type': 'PostalAddress',
            streetAddress: [siteConfig.address.line1, siteConfig.address.line2]
              .filter(Boolean)
              .join(', '),
            addressLocality: siteConfig.address.city,
            addressRegion: siteConfig.address.region,
            postalCode: siteConfig.address.postcode,
            addressCountry: siteConfig.address.country,
          },
          areaServed: 'United Kingdom',
          openingHours: ['Mo-Fr 07:30-18:30', 'Sa 08:00-14:00', 'Su emergency call-outs'],
          sameAs,
        },
      ],
    }
  }, [])

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
