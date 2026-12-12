import { STATS } from '../../data/siteData'
import { useLanguage } from '../../context/LanguageContext'
import { CountUp } from '../text'

const TECH_BADGES = [
  'RO Reverse Osmosis',
  'UV-C Sterilization',
  'UF Hollow Fiber',
  'Alkaline + Copper Mineral',
  'Whole-House Water Softener',
  'Commercial RO Plants',
  'Pure Shield Technology',
]

export function TrustStripSection() {
  const { t } = useLanguage()

  const stats = [
    { ...STATS.customers, label: t.trust.customers },
    { ...STATS.years, label: t.trust.years },
    { ...STATS.response, label: t.trust.response },
    { ...STATS.areas, label: t.trust.areas },
  ]

  return (
    <section aria-label="Trust statistics and purifier technologies" className="bg-ink text-white">
      <div className="container-aqua py-10 sm:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white/5 border border-white/15 p-5 sm:p-6 text-center sm:text-left"
            >
              <p
                className="font-heading text-mint tabular-nums leading-none"
                style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
              >
                <CountUp end={stat.end} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-[14px] text-white/82">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee of purifier tech badges (13px Manrope 600, 48px gap) */}
      <div className="border-t border-white/15 bg-deep/40 py-3.5 overflow-hidden">
        <div className="animate-marquee items-center gap-12">
          {[...TECH_BADGES, ...TECH_BADGES].map((badge, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-3 text-meta font-semibold tracking-[0.12em] uppercase text-mint whitespace-nowrap"
            >
              <span className="w-2 h-2 rounded-full bg-aqua" aria-hidden="true" />
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
