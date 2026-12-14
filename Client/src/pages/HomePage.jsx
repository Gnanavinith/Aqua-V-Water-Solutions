import { lazy, Suspense, useEffect } from 'react'
import { useSiteContent } from '../hooks/useSiteContent'
import { ensureGsapPlugins } from '../lib/gsapConfig'
import { SeoHead } from '../components/common/SeoHead'
import { HeroSection } from '../components/sections/HeroSection'
import { TrustStripSection } from '../components/sections/TrustStripSection'
import { AboutSection } from '../components/sections/AboutSection'

const ServicesSection = lazy(() =>
  import('../components/sections/ServicesSection').then((m) => ({ default: m.ServicesSection }))
)
const PurificationProcessSection = lazy(() =>
  import('../components/sections/PurificationProcessSection').then((m) => ({
    default: m.PurificationProcessSection,
  }))
)
const WhyChooseUsSection = lazy(() =>
  import('../components/sections/WhyChooseUsSection').then((m) => ({
    default: m.WhyChooseUsSection,
  }))
)
const GallerySection = lazy(() =>
  import('../components/sections/GallerySection').then((m) => ({ default: m.GallerySection }))
)
const TestimonialsSection = lazy(() =>
  import('../components/sections/TestimonialsSection').then((m) => ({
    default: m.TestimonialsSection,
  }))
)
const ServiceAreasSection = lazy(() =>
  import('../components/sections/ServiceAreasSection').then((m) => ({
    default: m.ServiceAreasSection,
  }))
)
const FaqSection = lazy(() =>
  import('../components/sections/FaqSection').then((m) => ({ default: m.FaqSection }))
)
const EnquirySection = lazy(() =>
  import('../components/sections/EnquirySection').then((m) => ({ default: m.EnquirySection }))
)

function ScrollTriggerRefresh() {
  useEffect(() => {
    const { ScrollTrigger } = ensureGsapPlugins()
    ScrollTrigger.refresh()
  }, [])
  return null
}

export default function HomePage() {
  const { services, testimonials, faqs, gallery } = useSiteContent()

  return (
    <>
      <SeoHead
        title="RO Water Purifier Sales & Service in Coimbatore | Aqua V Water Solutions"
        description="RO + UV + UF + Alkaline purifiers, water softeners and same-day RO service in Coimbatore, Madhukarai and Pollachi. Call 90433 62688. Open 8 AM–8 PM."
        keywords="RO water purifier Coimbatore, RO service Madhukarai, water purifier Pollachi, RO plant service, water softener Coimbatore, alkaline water purifier, Pure Shield Technology, Aqua V Water Solutions"
        path="/"
      />
      <HeroSection />
      <TrustStripSection />
      <AboutSection />
      <Suspense fallback={<div className="py-24 text-center text-deep/60">Loading section...</div>}>
        <ServicesSection services={services} />
        <PurificationProcessSection />
        <WhyChooseUsSection />
        <GallerySection items={gallery} />
        <TestimonialsSection items={testimonials} />
        <ServiceAreasSection />
        <FaqSection items={faqs} />
        <EnquirySection />
        <ScrollTriggerRefresh />
      </Suspense>
    </>
  )
}
