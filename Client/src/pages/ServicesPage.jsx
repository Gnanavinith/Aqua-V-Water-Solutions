import { useSiteContent } from '../hooks/useSiteContent'
import { SeoHead } from '../components/common/SeoHead'
import { ServicesSection } from '../components/sections/ServicesSection'
import { PurificationProcessSection } from '../components/sections/PurificationProcessSection'
import { EnquirySection } from '../components/sections/EnquirySection'
import { MaskRise, ScrambleDecode } from '../components/text'

export default function ServicesPage() {
  const { services } = useSiteContent()

  return (
    <>
      <SeoHead
        title="RO Purifiers, Water Softeners & RO Plant Service | Aqua V Water Solutions Coimbatore"
        description="Explore RO + UV + UF + Alkaline purifiers, commercial RO plant service & AMC, whole-house water softeners, installation, and genuine membrane replacement across Coimbatore, Madhukarai & Pollachi."
        keywords="RO plant service Coimbatore, whole-house water softener Coimbatore, RO AMC Madhukarai, alkaline RO purifier Pollachi, filter replacement"
        path="/services"
        breadcrumbName="Services"
      />
      <section className="pt-16 pb-8 bg-ink text-white">
        <div className="container-aqua">
          <p className="text-xs uppercase tracking-[0.22em] text-mint font-semibold mb-2">
            <ScrambleDecode text="RO Sales · Service · Water Softeners · AMC" />
          </p>
          <MaskRise
            as="h1"
            immediate
            className="font-heading text-white"
            style={{ fontSize: 'var(--text-h1)' }}
          >
            Purifiers, RO Plants &amp; Softeners
          </MaskRise>
          <p className="mt-4 max-w-2xl text-white/80">
            Tailored water treatment for Coimbatore, Madhukarai &amp; Pollachi homes, apartments,
            and commercial establishments.
          </p>
        </div>
      </section>
      <ServicesSection services={services} />
      <PurificationProcessSection />
      <EnquirySection initialService="New RO purchase" />
    </>
  )
}
