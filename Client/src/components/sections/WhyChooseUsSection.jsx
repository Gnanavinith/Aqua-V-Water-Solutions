import { Clock, ShieldCheck, Sparkles, Wrench } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { SectionHeader } from '../common/SectionHeader'
import { SplitFlap, StrikeReplace, VariableWeight } from '../text'

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Pure Shield Filtration',
    highlight: 'Multi-stage RO + UV + UF + Alkaline',
    detail: 'tuning customized for high-TDS borewell water.',
  },
  {
    icon: Wrench,
    title: 'Same-Day Local Response',
    highlight: 'Dedicated service technicians',
    detail: 'covering Madhukarai, Coimbatore, and Pollachi daily.',
  },
  {
    icon: Sparkles,
    title: 'Transparent TDS Report',
    highlight: 'Digital TDS & pH reading',
    detail: 'shown to you before and after every service or installation.',
  },
]

export function WhyChooseUsSection() {
  const { t } = useLanguage()

  const hoursBoard = (
    <div className="card-aqua px-5 py-4 bg-foam/90 flex flex-col gap-2">
      <span className="inline-flex items-center gap-2 text-eyebrow text-teal">
        <Clock className="w-4 h-4 text-teal shrink-0" />
        Service Hours · All 7 Days
      </span>
      <SplitFlap text="8 AM - 8 PM" className="text-lg sm:text-xl font-semibold" />
    </div>
  )

  return (
    <section id="why-us" className="section-pad bg-white">
      <div className="container-aqua">
        <SectionHeader
          eyebrow={t.sections.whyTag}
          title={t.sections.whyTitle}
          animated="fade"
          action={hoursBoard}
        />

        {/* Equal-height Strike-and-replace transformation cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="rounded-[24px] p-6 sm:p-7 bg-foam border border-aqua/20 flex flex-col justify-between h-full">
            <div>
              <span className="text-eyebrow text-teal block mb-3">
                Water Quality Transformation
              </span>
              <StrikeReplace oldText="Hard water" newText="Pure water" />
            </div>
            <p className="mt-4 text-small text-body">
              Eliminate white scaling on taps, salty taste, and harsh borewell minerals with our
              tailored RO &amp; softener systems.
            </p>
          </div>

          <div className="rounded-[24px] p-6 sm:p-7 bg-foam border border-aqua/20 flex flex-col justify-between h-full">
            <div>
              <span className="text-eyebrow text-teal block mb-3">
                Verified Digital TDS Drop
              </span>
              <StrikeReplace oldText="TDS 800" newText="TDS 80" />
            </div>
            <p className="mt-4 text-small text-body">
              Precision membrane + mineralizer calibration keeps healthy natural minerals intact at
              an ideal 60–100 ppm taste profile.
            </p>
          </div>
        </div>

        {/* Benefit pillars — Gilda Display H3s + Manrope copy */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BENEFITS.map(({ icon: Icon, title, highlight, detail }) => (
            <div
              key={title}
              className="rounded-[24px] p-6 sm:p-7 border border-deep/12 bg-white hover:border-aqua/40 transition-colors flex flex-col h-full"
            >
              <div className="w-11 h-11 rounded-2xl bg-foam text-teal flex items-center justify-center mb-5 shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-h3 text-ink mb-2">{title}</h3>
              <p className="text-small text-body">
                <VariableWeight className="text-ink">{highlight}</VariableWeight> {detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
