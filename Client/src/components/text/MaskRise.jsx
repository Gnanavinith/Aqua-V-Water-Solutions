import { useEffect, useRef } from 'react'
import { ensureGsapPlugins } from '../../lib/gsapConfig'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * 4. MaskRise — lines rise smoothly from an overflow-hidden mask (H1/H2 headings).
 * Uses GSAP ScrollTrigger + SplitText with clean fallback for reduced-motion.
 */
export function MaskRise({
  children,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}) {
  const reduced = useReducedMotion()
  const ref = useRef(null)

  useEffect(() => {
    if (reduced || !ref.current) return
    const { gsap, SplitText } = ensureGsapPlugins()
    let split

    const ctx = gsap.context(() => {
      try {
        split = new SplitText(ref.current, { type: 'lines', linesClass: 'fx-mask-rise__line' })
        const targets = split.lines?.length ? split.lines : [ref.current]

        // Wrap each line text so overflow-hidden masks the upward slide
        targets.forEach((line) => {
          const inner = document.createElement('span')
          inner.className = 'fx-mask-rise__inner'
          while (line.firstChild) inner.appendChild(line.firstChild)
          line.appendChild(inner)
        })

        const inners = ref.current.querySelectorAll('.fx-mask-rise__inner')
        const animConfig = {
          yPercent: 110,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          delay,
          ease: 'power3.out',
        }

        if (immediate) {
          gsap.from(inners, animConfig)
        } else {
          gsap.from(inners, {
            ...animConfig,
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 86%',
              once: true,
            },
          })
        }
      } catch {
        gsap.from(ref.current, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          delay,
          ease: 'power3.out',
          scrollTrigger: immediate
            ? undefined
            : { trigger: ref.current, start: 'top 88%', once: true },
        })
      }
    }, ref)

    return () => {
      ctx.revert()
      if (split && split.revert) split.revert()
    }
  }, [children, delay, immediate, reduced])

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
