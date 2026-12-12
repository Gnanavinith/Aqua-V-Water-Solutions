import { useSiteContent } from '../hooks/useSiteContent'
import { SeoHead } from '../components/common/SeoHead'
import { GallerySection } from '../components/sections/GallerySection'
import { EnquirySection } from '../components/sections/EnquirySection'
import { MaskRise, ScrambleDecode } from '../components/text'

export default function GalleryPage() {
  const { gallery } = useSiteContent()

  return (
    <>
      <SeoHead
        title="RO Purifier & Water Softener Installations | Aqua V Water Solutions Gallery"
        description="View real domestic RO + UV + Alkaline installations, commercial stainless steel RO plants, whole-house softeners, and live TDS water checks across Coimbatore, Madhukarai & Pollachi."
        keywords="RO purifier installation photos Coimbatore, commercial RO plant Pollachi, water softener Madhukarai gallery"
        path="/gallery"
        breadcrumbName="Gallery"
      />
      <section className="pt-16 pb-8 bg-ink text-white">
        <div className="container-aqua">
          <p className="text-xs uppercase tracking-[0.22em] text-mint font-semibold mb-2">
            <ScrambleDecode text="Aqua V Installations & Service Work" />
          </p>
          <MaskRise
            as="h1"
            immediate
            className="font-heading text-white"
            style={{ fontSize: 'var(--text-h1)' }}
          >
            Recent Installations &amp; Water Systems
          </MaskRise>
          <p className="mt-4 max-w-2xl text-white/80">
            Click any photo to inspect our kitchen RO purifiers, commercial RO plants, water
            softeners, and digital TDS checkups.
          </p>
        </div>
      </section>
      <GallerySection items={gallery} />
      <EnquirySection />
    </>
  )
}
