import { useLayoutEffect, useRef } from 'react'
import { ensureGsapPlugins } from '../../lib/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 11. ScrollReveal — paragraph opacity and blur reveal word by word.
 * Uses scroll-scrubbed ScrollTrigger by default; supports scrub={false} for dynamic sliders.
 */
export function ScrollReveal({
  text = '',
  className = '',
  as: Tag = 'p',
  scrub = true,
  ...rest
}) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const words = text.split(' ')

  useLayoutEffect(() => {
    if (reduced || !ref.current) return
    const node = ref.current
    const { gsap, ScrollTrigger } = ensureGsapPlugins()

    const ctx = gsap.context(() => {
      const els = node.querySelectorAll('.fx-scroll-reveal__word')

      if (scrub) {
        gsap.fromTo(
          els,
          { opacity: 0.25, filter: 'blur(2px)' },
          {
            opacity: 1,
            filter: 'blur(0px)',
            stagger: 0.04,
            ease: 'none',
            scrollTrigger: {
              trigger: node,
              start: 'top 86%',
              end: 'top 50%',
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          }
        )
      } else {
        gsap.fromTo(
          els,
          { opacity: 0.25, filter: 'blur(2px)' },
          {
            opacity: 1,
            filter: 'blur(0px)',
            stagger: 0.015,
            duration: 0.45,
            ease: 'power2.out',
            clearProps: 'opacity,filter',
          }
        )
      }
    }, ref)

    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [text, scrub, reduced])

  return (
    <Tag ref={ref} className={className} {...rest}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="fx-scroll-reveal__word mr-[0.26em]">
          {word}
        </span>
      ))}
    </Tag>
  )
}
