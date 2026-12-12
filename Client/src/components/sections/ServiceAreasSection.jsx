import { ExternalLink, MapPin } from 'lucide-react'
import { BUSINESS } from '../../data/siteData'
import { useLanguage } from '../../context/LanguageContext'
import { MaskRise, ScrambleDecode, SquiggleUnderline } from '../text'

const AREA_DETAILS = [
  {
    name: 'Madhukarai & Palakkad Road',
    note: 'Our Madhukarai workshop delivers the fastest doorstep RO service, high-TDS borewell water purification, and new RO installations along Palakkad Road.',
  },
  {
    name: 'Coimbatore City & Podanur',
    note: 'Same-day RO water purifier sales, all-brand RO repair, RO AMC plans, and whole-house water softeners across Podanur, Kuniyamuthur, Ukkadam, Vellalore, Sundakkamuthur & Kovaipudur.',
  },
  {
    name: 'Eachanari, Malumichampatti & Kinathukadavu',
    note: 'Dedicated support for colleges, apartments, factories, and residential layouts needing 25 LPH+ commercial RO plants and routine membrane replacement.',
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.22em] text-aqua font-semibold mb-2">
              <ScrambleDecode text={t.sections.areasTag} />
            </p>
            <MaskRise
              as="h2"
              className="font-heading text-ink mb-6"
              style={{ fontSize: 'var(--text-h2)' }}
            >
              {t.sections.areasTitle}
            </MaskRise>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {AREA_DETAILS.map((area) => (
                <div
                  key={area.name}
                  className="p-4 rounded-2xl bg-foam border border-aqua/15 flex flex-col gap-2"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-aqua/15 text-deep flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <h3 className="font-heading text-lg text-ink">
                      <SquiggleUnderline>{area.name}</SquiggleUnderline>
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-ink/75 leading-relaxed">{area.note}</p>
                </div>
              ))}
            </div>

            {/* Visible Tamil regional service summary for local Tamil search & users */}
            <div
              lang="ta"
              className="mt-5 p-4 rounded-2xl bg-ink text-white/90 border border-mint/20 text-xs sm:text-sm leading-relaxed"
            >
              <p className="font-semibold text-mint mb-1">
                தமிழ் சேவை தகவல் · கோயம்புத்தூர், மதுக்கரை &amp; பொள்ளாச்சி
              </p>
              <p>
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
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-deep text-white text-sm font-semibold hover:bg-ink transition"
              >
                <span>Open Shop Location on Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="card-aqua overflow-hidden p-2 bg-foam">
              <iframe
                title="Aqua V Water Solutions Location Map — Madhukarai, Coimbatore"
                src={BUSINESS.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[380px] sm:h-[480px] rounded-[20px] border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
