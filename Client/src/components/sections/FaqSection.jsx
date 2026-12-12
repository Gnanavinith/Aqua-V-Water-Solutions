import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { MaskRise, ScrambleDecode } from '../text'

export function FaqSection({ items = [] }) {
  const { t } = useLanguage()
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section id="faq" className="section-pad bg-foam">
      <div className="container-aqua max-w-4xl">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.22em] text-aqua font-semibold mb-2">
            <ScrambleDecode text={t.sections.faqTag} />
          </p>
          <MaskRise
            as="h2"
            className="font-heading text-ink"
            style={{ fontSize: 'var(--text-h2)' }}
          >
            {t.sections.faqTitle}
          </MaskRise>
        </div>

        <div className="space-y-4">
          {items.map((faq, idx) => {
            const isOpen = openIdx === idx
            return (
              <div key={faq._id || idx} className="card-aqua overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-heading text-lg sm:text-xl text-ink">{faq.question}</span>
                  <span
                    className={`w-8 h-8 rounded-full bg-foam text-deep flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-45 bg-aqua text-white' : ''
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm sm:text-base text-ink/80 leading-relaxed border-t border-aqua/10 pt-4">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
