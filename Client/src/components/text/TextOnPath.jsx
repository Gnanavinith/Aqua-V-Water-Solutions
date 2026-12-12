import { useEffect, useId, useRef } from 'react'
import { ensureGsapPlugins } from '../../lib/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 14. TextOnPath — SVG textPath flowing along a curved water pipe / wave line.
 */
export function TextOnPath({
  text = 'SEDIMENT • CARBON • RO MEMBRANE • UV • UF • ALKALINE MINERAL SHIELD • ',
  className = '',
  strokeColor = 'rgba(10, 165, 201, 0.35)',
  textColor = '#0B4F8A',
}) {
  const reduced = useReducedMotion()
  const rawId = useId()
  const pathId = `pipe-path-${rawId.replace(/:/g, '')}`
  const textPathRef = useRef(null)
  const wrapperRef = useRef(null)

  useEffect(() => {
    if (reduced || !textPathRef.current || !wrapperRef.current) return
    const { gsap } = ensureGsapPlugins()
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textPathRef.current,
        { attr: { startOffset: '28%' } },
        {
          attr: { startOffset: '-12%' },
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      )
    }, wrapperRef)

    return () => ctx.revert()
  }, [reduced])

  return (
    <div ref={wrapperRef} className={`fx-text-path ${className}`}>
      <svg viewBox="0 0 1200 130" className="w-full h-auto overflow-visible" aria-label={text}>
        <defs>
          <path
            id={pathId}
            d="M -40 78 Q 220 14, 480 78 T 1000 78 T 1260 60"
            fill="none"
          />
        </defs>
        <use href={`#${pathId}`} stroke={strokeColor} strokeWidth="2.5" strokeDasharray="8 8" />
        <text
          fill={textColor}
          fontSize="16"
          fontWeight="600"
          letterSpacing="4"
          className="uppercase font-heading"
        >
          <textPath ref={textPathRef} href={`#${pathId}`} startOffset={reduced ? '4%' : '18%'}>
            {text}
          </textPath>
        </text>
      </svg>
    </div>
  )
}
