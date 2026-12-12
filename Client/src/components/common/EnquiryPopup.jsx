import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Droplets, X } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EnquiryForm } from './EnquiryForm'

const SESSION_KEY = 'aquav_popup_seen'

/**
 * Opens an enquiry modal 5 seconds after opening the site (once per session,
 * skipped on /dev/effects).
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
          transition={{ duration: 0.25 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[95] bg-ink/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="popup-enquiry-title"
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-[24px] bg-white shadow-2xl border border-aqua/20 overflow-hidden my-auto"
          >
            {/* Header */}
            <div className="bg-ink text-white px-6 py-5 pr-14 flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-aqua/20 text-mint flex items-center justify-center shrink-0">
                <Droplets className="w-5 h-5" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-mint font-semibold">
                  Free TDS Water Check &amp; Quote
                </p>
                <h2 id="popup-enquiry-title" className="font-heading text-2xl text-white">
                  Book Your RO Demo or Service
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close popup form"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 sm:p-6 bg-foam max-h-[80vh] overflow-y-auto">
              <EnquiryForm compact />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
