import { useEffect, useRef } from 'react'
import { ensureGsapPlugins } from '../../lib/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 11. ScrollReveal — paragraph opacity and blur reveal word by word tied to scroll.
 */
export function ScrollReveal({ text = '', className = '', as: Tag = 'p' }) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const words = text.split(' ')

  useEffect(() => {
    if (reduced || !ref.current) return
    const { gsap } = ensureGsapPlugins()
    const ctx = gsap.context(() => {
      const els = ref.current.querySelectorAll('.fx-scroll-reveal__word')
      gsap.fromTo(
        els,
        { opacity: 0.22, filter: 'blur(3px)' },
        {
          opacity: 1,
          filter: 'blur(0px)',
          stagger: 0.04,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 86%',
            end: 'bottom 65%',
            scrub: 0.6,
          },
        }
      )
    }, ref)

    return () => ctx.revert()
  }, [text, reduced])

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="fx-scroll-reveal__word mr-[0.26em]">
          {word}
        </span>
      ))}
    </Tag>
  )
}
