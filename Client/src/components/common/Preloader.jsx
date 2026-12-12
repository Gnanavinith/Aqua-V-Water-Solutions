import { useEffect, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Lightweight (< 900ms) water-fill preloader on initial page load.
 */
export function Preloader() {
  const reduced = useReducedMotion()
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    if (reduced) return
    const timer = setTimeout(() => setDismissed(true), 820)
    return () => clearTimeout(timer)
  }, [reduced])

  if (reduced || dismissed) return null

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-white transition-opacity duration-300"
    >
      <div className="relative flex items-center justify-center w-20 h-20 rounded-full border border-mint/30 bg-deep/40 overflow-hidden shadow-lg">
        <div
          className="absolute inset-x-0 bottom-0 bg-grad-water transition-all duration-700 ease-out"
          style={{ height: '100%', animation: 'waterRise 0.75s ease-out forwards' }}
        />
        <img
          src="/aqua-v-professional-logo/aqua-v-professional-logo/svg/07-mark-on-dark.svg"
          alt=""
          width="100"
          height="100"
          className="relative z-10 w-11 h-11 object-contain drop-shadow"
        />
      </div>
      <p className="mt-4 font-heading text-xl tracking-wide text-mint">Aqua V</p>
      <p className="text-meta uppercase tracking-[0.2em] text-white/82 mt-1">
        Pure Shield Technology
      </p>
      <style>{`
        @keyframes waterRise {
          from { transform: translateY(100%); }
          to { transform: translateY(0%); }
        }
      `}</style>
    </div>
  )
}
