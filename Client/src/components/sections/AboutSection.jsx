import { Award, CheckCircle2, Droplets } from 'lucide-react'
import { BUSINESS } from '../../data/siteData'
import { useLanguage } from '../../context/LanguageContext'
import { ResponsiveImage } from '../common/ResponsiveImage'
import { SectionHeader } from '../common/SectionHeader'
import { MarkerHighlight, ScrollReveal, TextMask } from '../text'

export function AboutSection() {
  const { t } = useLanguage()

  return (
    <section id="about" className="section-pad bg-white relative overflow-hidden">
      {/* Decorative watermark placed behind section rather than competing with H2 */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-10 flex justify-center opacity-[0.06] overflow-hidden"
      >
        <TextMask
          as="span"
          className="font-heading text-[6rem] sm:text-[9rem] lg:text-[12rem] leading-none tracking-tight whitespace-nowrap"
        >
          PURE SHIELD
        </TextMask>
      </div>

      <div className="container-aqua relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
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
                <span className="w-10 h-10 rounded-full bg-aqua/15 text-teal flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-heading text-h4 text-ink">{BUSINESS.owner}</p>
                  <p className="text-meta text-muted">Founder &amp; Lead RO Specialist</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Story */}
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow={t.about.tag}
              title={t.about.heading}
              animated="stagger"
              className="!mb-6"
            />

            <div className="space-y-4 text-body text-body max-w-[65ch]">
              <ScrollReveal text={t.about.p1} />
              <p>
                Led by <span className="font-semibold text-ink">{BUSINESS.owner}</span> with
                hands-on expertise across domestic RO + UV + UF + Alkaline purifiers, water
                softeners, and commercial RO plants, we test your source TDS first and give{' '}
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
                  className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-foam border border-aqua/15 text-small text-ink"
                >
                  <CheckCircle2 className="w-4 h-4 text-teal shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2 text-meta text-muted">
              <Droplets className="w-4 h-4 text-teal shrink-0" />
              <span>Based in {BUSINESS.address}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
