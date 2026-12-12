import { useEffect, useState } from 'react'
import { ArrowUp, Phone } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { BUSINESS, buildWhatsAppUrl } from '../../data/siteData'

/**
 * Fixed bottom-right floating action buttons: 52px, 12px from edges, 12px gap,
 * with scroll-to-top hidden on mobile.
 */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="fab-container fixed z-50 flex flex-col items-end">
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fab-top fab-btn rounded-full bg-white text-ink border border-aqua/30 shadow-lg flex items-center justify-center hover:bg-foam transition cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      <a
        href={BUSINESS.phoneHref}
        aria-label={`Call ${BUSINESS.phoneDisplay}`}
        className="fab-btn rounded-full bg-deep text-white shadow-lg flex items-center justify-center hover:bg-ink transition"
      >
        <Phone className="w-5 h-5" />
      </a>

      <div className="relative">
        <span
          aria-hidden="true"
          className="animate-pulse-ring absolute inset-0 rounded-full bg-whatsapp"
        />
        <a
          href={buildWhatsAppUrl({ service: 'RO purifier or service' })}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fab-btn relative rounded-full bg-whatsapp text-white shadow-xl flex items-center justify-center hover:brightness-95 transition"
        >
          <FaWhatsapp className="w-6 h-6" />
        </a>
      </div>
    </div>
  )
}
