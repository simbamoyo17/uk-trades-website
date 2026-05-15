import { Helmet } from 'react-helmet-async'
import { siteConfig } from '../data/siteConfig'

export function Seo() {
  const canonical = siteConfig.siteUrl.replace(/\/$/, '')

  return (
    <Helmet>
      <html lang={siteConfig.locale} />
      <title>{siteConfig.title}</title>
      <meta name="description" content={siteConfig.description} />
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content="website" />
      <meta property="og:locale" content={siteConfig.locale.replace('-', '_')} />
      <meta property="og:title" content={siteConfig.title} />
      <meta property="og:description" content={siteConfig.description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content={siteConfig.siteName} />
      <meta property="og:image" content={siteConfig.ogImageUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={siteConfig.title} />
      <meta name="twitter:description" content={siteConfig.description} />
      <meta name="twitter:image" content={siteConfig.ogImageUrl} />

      <meta name="theme-color" content="#050608" />
    </Helmet>
  )
}
