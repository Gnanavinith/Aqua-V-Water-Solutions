import { useLayoutEffect, useRef } from 'react'
import { ensureGsapPlugins } from '../../lib/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { MaskRise, ScrambleDecode, WordStagger } from '../text'

/**
 * Reusable section header ensuring identical left edge, vertical spacing (12px/16px/40px),
 * eyebrow contrast, H2 scale, and right-aligned action baseline across every section.
 */
export function SectionHeader({
  eyebrow,
  title,
  lede,
  align = 'left',
  action = null,
  dark = false,
  animated = 'fade', // 'fade' | 'mask' | 'stagger' | 'none'
  className = '',
}) {
  const reduced = useReducedMotion()
  const titleWrapRef = useRef(null)
  const isCentered = align === 'center' && !action

  useLayoutEffect(() => {
    if (reduced || animated !== 'fade' || !titleWrapRef.current) return
    const el = titleWrapRef.current
    const { gsap } = ensureGsapPlugins()

    gsap.set(el, { y: 18, opacity: 0 })

    const reveal = () => {
      gsap.to(el, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          reveal()
          obs.disconnect()
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -24px 0px' }
    )
    obs.observe(el)

    return () => {
      obs.disconnect()
      gsap.killTweensOf(el)
      gsap.set(el, { clearProps: 'transform,opacity' })
    }
  }, [animated, reduced, title])

  const eyebrowColor = dark ? 'text-mint' : 'text-teal'
  const headingColor = dark ? 'text-white' : 'text-ink'
  const ledeColor = dark ? 'text-white/82' : 'text-body'

  const renderHeading = () => {
    if (animated === 'mask') {
      return (
        <MaskRise as="h2" className={`text-h2 ${headingColor}`}>
          {title}
        </MaskRise>
      )
    }
    if (animated === 'stagger') {
      return (
        <WordStagger text={title} as="h2" className={`text-h2 ${headingColor}`} />
      )
    }
    return (
      <div ref={titleWrapRef}>
        <h2 className={`text-h2 ${headingColor}`}>{title}</h2>
      </div>
    )
  }

  return (
    <div
      className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10 ${
        isCentered ? 'items-center text-center md:justify-center' : ''
      } ${className}`}
    >
      <div className={isCentered ? 'max-w-2xl mx-auto' : 'max-w-2xl'}>
        {eyebrow && (
          <p className={`text-eyebrow ${eyebrowColor} mb-3`}>
            <ScrambleDecode text={eyebrow} />
          </p>
        )}

        {renderHeading()}

        {lede && (
          <p className={`text-lede ${ledeColor} mt-4 ${isCentered ? 'mx-auto' : ''}`}>
            {lede}
          </p>
        )}
      </div>

      {action && <div className="md:shrink-0 w-full md:w-auto">{action}</div>}
    </div>
  )
}
