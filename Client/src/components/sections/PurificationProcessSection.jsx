import { useLayoutEffect, useRef } from 'react'
import { PURIFICATION_STAGES } from '../../data/siteData'
import { useLanguage } from '../../context/LanguageContext'
import { ensureGsapPlugins } from '../../lib/gsapConfig'
import { MaskRise, OutlineToFill, ScrambleDecode, TextOnPath } from '../text'

export function PurificationProcessSection() {
  const { t } = useLanguage()
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  useLayoutEffect(() => {
    if (!sectionRef.current || !trackRef.current) return
    const { gsap } = ensureGsapPlugins()
    const mm = gsap.matchMedia()

    mm.add(
      {
        desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      },
      (ctx) => {
        if (!ctx.conditions.desktop) return
        const track = trackRef.current
        const getDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 120)

        gsap.to(track, {
          x: () => -getDist(),
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${getDist()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
      },
      sectionRef
    )

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="process"
      className="process-section bg-ink text-white overflow-x-clip relative"
    >
      <div className="container-aqua mb-6 lg:mb-8">
        <p className="text-xs uppercase tracking-[0.22em] text-mint font-semibold mb-2">
          <ScrambleDecode text={t.sections.processTag} />
        </p>
        <MaskRise
          as="h2"
          className="font-heading text-white"
          style={{ fontSize: 'var(--text-h2)' }}
        >
          {t.sections.processTitle}
        </MaskRise>
      </div>

      {/* Curved Water Pipe Line on md+ */}
      <div className="hidden md:block mb-8 px-4 opacity-90">
        <TextOnPath
          strokeColor="rgba(126, 224, 208, 0.35)"
          textColor="#7EE0D0"
          text="01 SEDIMENT  →  02 CARBON  →  03 RO MEMBRANE  →  04 UV STERILIZER  →  05 UF GUARD  →  06 ALKALINE MINERAL  •  "
        />
      </div>

      {/* Stage Chips on phones instead of shrunk SVG */}
      <ul className="md:hidden flex flex-wrap gap-2 px-4 mb-6 text-xs text-mint">
        {['Sediment', 'Carbon', 'RO', 'UV', 'UF', 'Alkaline'].map((stage, i) => (
          <li key={stage} className="px-3 py-1 rounded-full border border-mint/30 bg-white/5">
            0{i + 1} · {stage}
          </li>
        ))}
      </ul>

      {/* Swipeable snap carousel on mobile/tablet; GSAP horizontal pinned track on lg+ */}
      <div
        ref={trackRef}
        className="process-track lg:px-[max(2rem,calc((100vw-1280px)/2))]"
      >
        {PURIFICATION_STAGES.map((stage) => (
          <article
            key={stage.step}
            className="process-card rounded-[24px] bg-white/6 border border-mint/20 p-6 sm:p-7 backdrop-blur-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <OutlineToFill
                  text={stage.step}
                  strokeColor="#7EE0D0"
                  fillColor="#7EE0D0"
                  className="font-heading text-4xl sm:text-5xl"
                />
                <span className="px-3 py-1 rounded-full text-xs bg-aqua/20 text-mint border border-mint/25">
                  {stage.badge}
                </span>
              </div>

              <h3 className="font-heading text-2xl text-white">{stage.title}</h3>
              <p className="text-sm text-aqua mt-1">{stage.subtitle}</p>
              <p className="mt-4 text-sm text-white/75 leading-relaxed">{stage.detail}</p>
            </div>

            <div className="mt-6 h-1 w-full rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-2/3 bg-grad-water rounded-full" />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
