import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { SectionHeader } from '../common/SectionHeader'

export function FaqSection({ items = [] }) {
  const { t } = useLanguage()
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section id="faq" className="section-pad bg-foam">
      <div className="container-aqua">
        <SectionHeader
          eyebrow={t.sections.faqTag}
          title={t.sections.faqTitle}
          align="center"
          animated="fade"
        />

        <div className="space-y-4 max-w-4xl mx-auto">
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
                  <span className="font-heading text-h3 text-ink">{faq.question}</span>
                  <span
                    className={`w-11 h-11 rounded-full bg-foam text-deep flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-45 bg-teal text-white' : ''
                    }`}
                  >
                    <Plus className="w-5 h-5" />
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
                      <p className="px-6 pb-6 text-body text-body border-t border-aqua/15 pt-4 max-w-[68ch]">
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
