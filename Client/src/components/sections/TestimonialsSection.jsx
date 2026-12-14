import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { SectionHeader } from '../common/SectionHeader'
import { ScrollReveal } from '../text'

export function TestimonialsSection({ items = [] }) {
  const { t } = useLanguage()
  const [index, setIndex] = useState(0)

  if (!items.length) return null
  const current = items[index % items.length]

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length)
  const next = () => setIndex((i) => (i + 1) % items.length)

  const navButtons = (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={prev}
        aria-label="Previous testimonial"
        className="w-11 h-11 rounded-full border border-white/25 text-white flex items-center justify-center hover:bg-aqua hover:border-aqua transition cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next testimonial"
        className="w-11 h-11 rounded-full border border-white/25 text-white flex items-center justify-center hover:bg-aqua hover:border-aqua transition cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  )

  return (
    <section id="testimonials" className="section-pad bg-ink text-white relative overflow-hidden">
      <div className="container-aqua">
        <SectionHeader
          eyebrow={t.sections.testimonialsTag}
          title={t.sections.testimonialsTitle}
          dark
          animated="fade"
          action={navButtons}
        />

        <div className="rounded-[24px] bg-white/6 border border-mint/20 p-6 sm:p-10 backdrop-blur-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={current._id || index}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center justify-between gap-4 mb-6">
                <Quote className="w-8 h-8 text-mint/75" />
                <div className="flex items-center gap-1" aria-label={`${current.rating || 5} stars`}>
                  {Array.from({ length: current.rating || 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-sun text-sun" />
                  ))}
                </div>
              </div>

              {/* Reserved quote min-height prevents card height jumping between slides */}
              <div
                className="font-heading text-white max-w-[72ch] min-h-[10.5rem] sm:min-h-[8.5rem] flex items-center"
                style={{
                  fontSize: 'clamp(1.375rem, 2.4vw, 2rem)',
                  lineHeight: 1.4,
                }}
              >
                <ScrollReveal text={`“${current.quote}”`} scrub={false} />
              </div>

              <div className="mt-8 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-body text-mint">{current.name}</p>
                  <p className="text-meta text-white/65 mt-0.5">{current.area}</p>
                </div>
                {current.service && (
                  <span className="px-3.5 py-1.5 rounded-full text-meta bg-aqua/20 text-mint border border-mint/25">
                    {current.service}
                  </span>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots centered under author row */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {items.map((item, i) => (
              <button
                key={item._id || i}
                type="button"
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === index ? 'w-6 bg-mint' : 'w-2 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
