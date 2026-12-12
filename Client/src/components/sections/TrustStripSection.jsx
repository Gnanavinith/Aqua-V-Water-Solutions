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
    { end: 1000, suffix: '+', label: t.trust.customers },
    { end: 10, suffix: '+', label: t.trust.years },
    { end: 24, suffix: 'h', label: t.trust.response },
    { end: 3, suffix: '', label: t.trust.areas },
  ]

  return (
    <section aria-label="Trust statistics and purifier technologies" className="bg-ink text-white">
      <div className="container-aqua py-10 sm:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white/5 border border-white/10 p-5 text-center sm:text-left"
            >
              <p className="font-heading text-3xl sm:text-4xl text-mint">
                <CountUp end={stat.end} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-sm text-white/75">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee of purifier tech badges */}
      <div className="border-t border-white/10 bg-deep/40 py-3.5 overflow-hidden">
        <div className="animate-marquee items-center gap-8">
          {[...TECH_BADGES, ...TECH_BADGES].map((badge, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-3 text-sm tracking-wider uppercase text-mint/90 whitespace-nowrap px-4"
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
