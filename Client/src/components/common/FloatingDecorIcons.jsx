import { useEffect, useState } from 'react'
import { Droplet, Droplets, Filter, ShieldCheck, Sparkles, Wrench } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const ITEMS = [
  { Icon: Droplet, top: '14%', left: '6%', size: 28, speed: 18, duration: '7s', hideMobile: false },
  { Icon: Droplets, top: '24%', right: '8%', size: 32, speed: -22, duration: '8.5s', hideMobile: true },
  { Icon: ShieldCheck, top: '56%', left: '4%', size: 26, speed: 14, duration: '9s', hideMobile: true },
  { Icon: Sparkles, top: '70%', right: '10%', size: 24, speed: -16, duration: '6.5s', hideMobile: false },
  { Icon: Filter, top: '38%', right: '4%', size: 22, speed: 20, duration: '10s', hideMobile: true },
  { Icon: Wrench, top: '82%', left: '12%', size: 22, speed: -12, duration: '8s', hideMobile: true },
]

/**
 * Low-opacity floating water & service icons with gentle bobbing and mouse parallax.
 */
export function FloatingDecorIcons({ dark = false }) {
  const reduced = useReducedMotion()
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (reduced || typeof window === 'undefined') return
    if (window.innerWidth < 768) return

    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      setOffset({ x: nx, y: ny })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduced])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {ITEMS.map((item, idx) => {
        const { Icon, top, left, right, size, speed, duration, hideMobile } = item
        return (
          <div
            key={idx}
            className={`${hideMobile ? 'hidden md:block' : 'block'} absolute ${
              dark ? 'text-mint/20' : 'text-aqua/20'
            }`}
            style={{
              top,
              left,
              right,
              transform: reduced
                ? 'none'
                : `translate3d(${offset.x * speed}px, ${offset.y * speed}px, 0)`,
              transition: 'transform 0.35s ease-out',
            }}
          >
            <div
              style={{
                animation: reduced ? 'none' : `float-bob ${duration} ease-in-out infinite`,
                animationDelay: `${idx * 0.4}s`,
              }}
            >
              <Icon style={{ width: size, height: size }} strokeWidth={1.6} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
