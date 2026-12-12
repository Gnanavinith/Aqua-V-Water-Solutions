import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { MaskRise, ScrambleDecode, ScrollReveal } from '../text'

export function TestimonialsSection({ items = [] }) {
  const { t } = useLanguage()
  const [index, setIndex] = useState(0)

  if (!items.length) return null
  const current = items[index % items.length]

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length)
  const next = () => setIndex((i) => (i + 1) % items.length)

  return (
    <section id="testimonials" className="section-pad bg-ink text-white relative overflow-hidden">
      <div className="container-aqua">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-mint font-semibold mb-2">
              <ScrambleDecode text={t.sections.testimonialsTag} />
            </p>
            <MaskRise
              as="h2"
              className="font-heading text-white"
              style={{ fontSize: 'var(--text-h2)' }}
            >
              {t.sections.testimonialsTitle}
            </MaskRise>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-aqua hover:border-aqua transition cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-aqua hover:border-aqua transition cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="rounded-[24px] bg-white/6 border border-mint/20 p-7 sm:p-11 backdrop-blur-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={current._id || index}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center justify-between gap-4 mb-6">
                <Quote className="w-9 h-9 text-mint/70" />
                <div className="flex items-center gap-1" aria-label={`${current.rating || 5} stars`}>
                  {Array.from({ length: current.rating || 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-sun text-sun" />
                  ))}
                </div>
              </div>

              <div className="font-heading text-xl sm:text-3xl leading-snug text-white">
                <ScrollReveal text={`“${current.quote}”`} />
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-heading text-xl text-mint">{current.name}</p>
                  <p className="text-xs text-white/70">{current.area}</p>
                </div>
                {current.service && (
                  <span className="px-3.5 py-1.5 rounded-full text-xs bg-aqua/20 text-mint border border-mint/20">
                    {current.service}
                  </span>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="mt-6 flex items-center gap-2">
            {items.map((item, i) => (
              <button
                key={item._id || i}
                type="button"
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === index ? 'w-8 bg-mint' : 'w-2 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
