import { Award, CheckCircle2, Droplets } from 'lucide-react'
import { BUSINESS } from '../../data/siteData'
import { useLanguage } from '../../context/LanguageContext'
import { ResponsiveImage } from '../common/ResponsiveImage'
import {
  MarkerHighlight,
  ScrambleDecode,
  ScrollReveal,
  TextMask,
  WordStagger,
} from '../text'

export function AboutSection() {
  const { t } = useLanguage()

  return (
    <section id="about" className="section-pad bg-white relative overflow-hidden">
      <div className="container-aqua">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Visual */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-[24px] overflow-hidden shadow-xl border border-aqua/15">
              <ResponsiveImage
                basePath="/images/ro-service"
                alt="RO technician testing borewell water TDS with digital TDS meter in Madhukarai, Coimbatore"
                width={1280}
                height={960}
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>

            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-4 card-aqua p-4 sm:p-5 max-w-xs">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-aqua/15 text-aqua flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-heading text-lg text-ink">{BUSINESS.owner}</p>
                  <p className="text-xs text-ink/70">Founder &amp; Lead RO Specialist</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Story */}
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.22em] text-aqua font-semibold mb-3">
              <ScrambleDecode text={t.about.tag} />
            </p>

            <WordStagger
              text={t.about.heading}
              as="h2"
              className="font-heading text-ink block mb-6"
              style={{ fontSize: 'var(--text-h2)' }}
            />

            {/* Big TextMask water texture accent */}
            <div className="mb-6">
              <TextMask
                as="p"
                className="font-heading text-4xl sm:text-5xl tracking-tight select-none"
              >
                PURE SHIELD
              </TextMask>
            </div>

            <div className="space-y-4 text-ink/85">
              <ScrollReveal text={t.about.p1} />
              <p>
                Led by <strong>{BUSINESS.owner}</strong> with hands-on expertise across domestic
                RO + UV + UF + Alkaline purifiers, water softeners, and commercial RO plants, we
                test your source TDS first and give{' '}
                <MarkerHighlight>transparent, zero-guesswork advice</MarkerHighlight>.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                'Free On-Site TDS Check',
                'Genuine Pure Shield Spares',
                'Same-Day Local Technicians',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-foam border border-aqua/15 text-sm text-ink"
                >
                  <CheckCircle2 className="w-4 h-4 text-aqua shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs text-deep/80">
              <Droplets className="w-4 h-4 text-aqua" />
              <span>Based in {BUSINESS.address}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
