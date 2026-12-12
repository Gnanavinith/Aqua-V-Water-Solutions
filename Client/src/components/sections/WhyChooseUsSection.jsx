import { Clock, ShieldCheck, Sparkles, Wrench } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { MaskRise, ScrambleDecode, SplitFlap, StrikeReplace, VariableWeight } from '../text'

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Pure Shield Filtration',
    detail: 'Multi-stage RO + UV + UF + Alkaline tuning customized for high-TDS borewell water.',
  },
  {
    icon: Wrench,
    title: 'Same-Day Local Response',
    detail: 'Dedicated service technicians covering Madhukarai, Coimbatore, and Pollachi daily.',
  },
  {
    icon: Sparkles,
    title: 'Transparent TDS Report',
    detail: 'Digital TDS & pH reading shown to you before and after every service or installation.',
  },
]

export function WhyChooseUsSection() {
  const { t } = useLanguage()

  return (
    <section id="why-us" className="section-pad bg-white">
      <div className="container-aqua">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-aqua font-semibold mb-2">
              <ScrambleDecode text={t.sections.whyTag} />
            </p>
            <MaskRise
              as="h2"
              className="font-heading text-ink"
              style={{ fontSize: 'var(--text-h2)' }}
            >
              {t.sections.whyTitle}
            </MaskRise>
          </div>

          {/* SplitFlap service hours board */}
          <div className="card-aqua px-6 py-4 bg-foam/80 flex flex-col gap-2">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-deep font-semibold">
              <Clock className="w-3.5 h-3.5 text-aqua" />
              Service Hours · All 7 Days
            </span>
            <SplitFlap text="8 AM - 8 PM" className="text-lg sm:text-xl font-bold" />
          </div>
        </div>

        {/* Strike-and-replace transformation cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="rounded-[24px] p-7 bg-foam border border-aqua/20 flex flex-col justify-between">
            <span className="text-xs uppercase tracking-[0.18em] text-deep/75 mb-3">
              Water Quality Transformation
            </span>
            <div className="font-heading text-2xl sm:text-3xl">
              <StrikeReplace oldText="Hard water" newText="Pure water" />
            </div>
            <p className="mt-3 text-sm text-ink/75">
              Eliminate white scaling on taps, salty taste, and harsh borewell minerals with our
              tailored RO &amp; softener systems.
            </p>
          </div>

          <div className="rounded-[24px] p-7 bg-foam border border-aqua/20 flex flex-col justify-between">
            <span className="text-xs uppercase tracking-[0.18em] text-deep/75 mb-3">
              Verified Digital TDS Drop
            </span>
            <div className="font-heading text-2xl sm:text-3xl">
              <StrikeReplace oldText="TDS 800" newText="TDS 80" />
            </div>
            <p className="mt-3 text-sm text-ink/75">
              Precision membrane + mineralizer calibration keeps healthy natural minerals intact at
              an ideal 60–100 ppm taste profile.
            </p>
          </div>
        </div>

        {/* Variable-weight interactive benefit pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BENEFITS.map(({ icon: Icon, title, detail }) => (
            <div
              key={title}
              className="rounded-[24px] p-7 border border-deep/12 bg-white hover:border-aqua/40 transition-colors"
            >
              <div className="w-11 h-11 rounded-2xl bg-foam text-aqua flex items-center justify-center mb-5">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-xl text-ink mb-2">
                <VariableWeight>{title}</VariableWeight>
              </h3>
              <p className="text-sm text-ink/80 leading-relaxed">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
