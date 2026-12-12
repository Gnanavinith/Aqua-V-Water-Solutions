import { SeoHead } from '../components/common/SeoHead'
import { EnquirySection } from '../components/sections/EnquirySection'
import { ServiceAreasSection } from '../components/sections/ServiceAreasSection'
import { MaskRise, ScrambleDecode } from '../components/text'

export default function ContactPage() {
  return (
    <>
      <SeoHead
        title="Book Free TDS Water Test & RO Service | Aqua V Water Solutions Madhukarai, Coimbatore"
        description="Contact Ram at Aqua V Water Solutions (Madhukarai, Coimbatore 641008). Call +91 90433 62688 or WhatsApp +91 80729 53556 from 8:00 AM – 8:00 PM daily for RO sales, service, AMC, and water softeners."
        keywords="RO service phone number Coimbatore, RO technician Madhukarai, book water purifier demo Pollachi, Aqua V Water Solutions contact"
        path="/contact"
        breadcrumbName="Contact"
      />
      <section className="pt-16 pb-8 bg-ink text-white">
        <div className="container-aqua">
          <p className="text-xs uppercase tracking-[0.22em] text-mint font-semibold mb-2">
            <ScrambleDecode text="Open Daily 8:00 AM – 8:00 PM" />
          </p>
          <MaskRise
            as="h1"
            immediate
            className="font-heading text-white"
            style={{ fontSize: 'var(--text-h1)' }}
          >
            Book a Free TDS Check or RO Service
          </MaskRise>
          <p className="mt-4 max-w-2xl text-white/80">
            Reach Ram directly by phone, WhatsApp, or enquiry form for fast service across
            Madhukarai, Coimbatore &amp; Pollachi.
          </p>
        </div>
      </section>
      <EnquirySection />
      <ServiceAreasSection />
    </>
  )
}
