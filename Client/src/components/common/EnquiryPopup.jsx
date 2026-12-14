import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Droplets, X } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EnquiryForm } from './EnquiryForm'

const SESSION_KEY = 'aquav_popup_seen'

/**
 * Opens an enquiry modal 5 seconds after opening the site (once per session,
 * skipped on /dev/effects). Renders as a clean bottom sheet on mobile and centered modal on sm+.
 */
export function EnquiryPopup() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const reduced = useReducedMotion()

  useEffect(() => {
    if (location.pathname.startsWith('/dev')) {
      return
    }
    try {
      if (sessionStorage.getItem(SESSION_KEY) === '1') return
    } catch {
      // ignore storage errors
    }

    const timer = setTimeout(() => {
      setOpen(true)
      try {
        sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        // ignore
      }
    }, 5000)

    return () => clearTimeout(timer)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[95] bg-ink/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="popup-enquiry-title"
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: 32, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full sm:max-w-lg rounded-t-[28px] sm:rounded-[24px] bg-white shadow-2xl border border-aqua/20 overflow-hidden max-h-[92dvh] flex flex-col"
          >
            {/* Header */}
            <div className="bg-ink text-white px-5 pt-3 pb-4 sm:px-6 sm:py-5 pr-14 shrink-0">
              {/* Mobile bottom-sheet pill indicator */}
              <div
                aria-hidden="true"
                className="sm:hidden mx-auto mb-3 h-1 w-10 rounded-full bg-white/25"
              />
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-aqua/20 text-mint flex items-center justify-center shrink-0">
                  <Droplets className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-eyebrow text-mint">Free TDS Check &amp; Quote</p>
                  <h2 id="popup-enquiry-title" className="font-heading text-h3 text-white mt-0.5">
                    Book Your RO Demo or Service
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close popup form"
                className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Flat embedded form — zero double-card nesting on mobile */}
            <div className="px-5 py-4 sm:p-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] bg-white overflow-y-auto">
              <EnquiryForm embedded />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
