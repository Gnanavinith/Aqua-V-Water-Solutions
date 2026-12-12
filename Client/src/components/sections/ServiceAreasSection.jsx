import { ExternalLink, MapPin } from 'lucide-react'
import { BUSINESS } from '../../data/siteData'
import { useLanguage } from '../../context/LanguageContext'
import { SectionHeader } from '../common/SectionHeader'
import { SquiggleUnderline } from '../text'

const AREA_DETAILS = [
  {
    name: 'Madhukarai & Palakkad Rd',
    note: 'Our Madhukarai workshop delivers the fastest doorstep RO service, high-TDS borewell water purification, and new RO installations along Palakkad Road.',
  },
  {
    name: 'Coimbatore & Podanur',
    note: 'Same-day RO water purifier sales, all-brand RO repair, RO AMC plans, and whole-house water softeners across Podanur, Kuniyamuthur, Ukkadam, Vellalore, Sundakkamuthur & Kovaipudur.',
  },
  {
    name: 'Eachanari & Kinathukadavu',
    note: 'Dedicated support for colleges, apartments, factories, and Malumichampatti layouts needing 25 LPH+ commercial RO plants and routine membrane replacement.',
  },
  {
    name: 'Pollachi',
    note: 'Full domestic RO + UV + UF + Alkaline purifier sales, water softener installation, and farm/commercial RO plant servicing across Pollachi and surrounding towns.',
  },
]

export function ServiceAreasSection() {
  const { t } = useLanguage()

  return (
    <section id="areas" className="section-pad bg-white">
      <div className="container-aqua">
        <SectionHeader
          eyebrow={t.sections.areasTag}
          title={t.sections.areasTitle}
          animated="fade"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6">
            {/* Equal-height 2x2 grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-4">
              {AREA_DETAILS.map((area) => (
                <div
                  key={area.name}
                  className="p-5 rounded-2xl bg-foam border border-aqua/15 flex flex-col h-full gap-3"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-10 h-10 rounded-full bg-aqua/15 text-teal flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <h3 className="font-heading text-h4 text-ink">
                      <SquiggleUnderline>{area.name}</SquiggleUnderline>
                    </h3>
                  </div>
                  <p className="text-small text-body">{area.note}</p>
                </div>
              ))}
            </div>

            {/* Visible Tamil regional service summary */}
            <div
              lang="ta"
              className="mt-5 p-5 rounded-2xl bg-ink text-white border border-mint/20 text-small leading-relaxed"
            >
              <p className="font-semibold text-mint mb-1.5">
                தமிழ் சேவை தகவல் · கோயம்புத்தூர், மதுக்கரை &amp; பொள்ளாச்சி
              </p>
              <p className="text-white/82">
                குடிநீர் சுத்திகரிப்பான் கோயம்புத்தூர், ஆர்ஓ வாட்டர் பியூரிஃபயர் விற்பனை,
                ஆர்ஓ சர்வீஸ் கோவை, பொள்ளாச்சி வாட்டர் பியூரிஃபயர் மற்றும் கடின நீர் வாட்டர்
                சாஃப்டனர் நிறுவலுக்கு காலை 8:00 AM முதல் இரவு 8:00 PM வரை {BUSINESS.phoneDisplay} என்ற
                எண்ணில் தொடர்பு கொள்ளவும்.
              </p>
            </div>

            <div className="mt-6">
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-deep text-white text-[14px] font-semibold hover:bg-ink transition w-full sm:w-auto"
              >
                <span>Open Shop Location on Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            {/* Fixed 4/3 aspect ratio with subtle dark/foam skeleton, no white loader box */}
            <div className="card-aqua overflow-hidden p-2 bg-deep/10">
              <div className="aspect-[4/3] w-full rounded-[18px] overflow-hidden bg-ink/10">
                <iframe
                  title="Aqua V Water Solutions Location Map — Madhukarai, Coimbatore"
                  src={BUSINESS.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
