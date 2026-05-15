import { lazy, Suspense } from 'react'
import { JsonLd } from './components/JsonLd'
import { Seo } from './components/Seo'
import { AboutSection } from './sections/AboutSection'
import { ContactSection } from './sections/ContactSection'
import { FloatingQuoteButton } from './sections/FloatingQuoteButton'
import { Footer } from './sections/Footer'
import { Header } from './sections/Header'
import { HeroSection } from './sections/HeroSection'
import { ProcessSection } from './sections/ProcessSection'
import { ServiceAreasSection } from './sections/ServiceAreasSection'
import { ServicesSection } from './sections/ServicesSection'
import { StickyMobileCta } from './sections/StickyMobileCta'
import { WhyChooseSection } from './sections/WhyChooseSection'

const GallerySection = lazy(() => import('./sections/GallerySection'))
const TestimonialsSection = lazy(() => import('./sections/TestimonialsSection'))
const FaqSection = lazy(() => import('./sections/FaqSection'))

function SectionFallback() {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center gap-4 px-4 py-20">
      <div className="h-1 w-32 overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-accent/60" />
      </div>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Loading section…</p>
    </div>
  )
}

function App() {
  return (
    <>
      <Seo />
      <JsonLd />
      <Header />
      <main className="bg-canvas pb-28 md:pb-0">
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <WhyChooseSection />
        <Suspense fallback={<SectionFallback />}>
          <GallerySection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <TestimonialsSection />
        </Suspense>
        <ProcessSection />
        <Suspense fallback={<SectionFallback />}>
          <FaqSection />
        </Suspense>
        <ServiceAreasSection />
        <ContactSection />
      </main>
      <Footer />
      <StickyMobileCta />
      <FloatingQuoteButton />
    </>
  )
}

export default App
