import { useLayoutEffect, useRef } from 'react'
import { Award, CheckCircle2, Droplets } from 'lucide-react'
import { BUSINESS } from '../../data/siteData'
import { useLanguage } from '../../context/LanguageContext'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { ensureGsapPlugins } from '../../lib/gsapConfig'
import { ResponsiveImage } from '../common/ResponsiveImage'
import { SectionHeader } from '../common/SectionHeader'
import { MarkerHighlight, ScrollReveal, TextMask } from '../text'

const HIGHLIGHTS = [
  'Free On-Site TDS Check',
  'Genuine Pure Shield Spares',
  'Same-Day Local Technicians',
]

export function AboutSection() {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const sectionRef = useRef(null)
  const watermarkRef = useRef(null)
  const visualRef = useRef(null)
  const chipsRef = useRef(null)

  useLayoutEffect(() => {
    if (reduced || !sectionRef.current) return
    const { gsap, ScrollTrigger } = ensureGsapPlugins()

    const ctx = gsap.context(() => {
      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { xPercent: -4 },
          {
            xPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      }

      if (visualRef.current) {
        gsap.fromTo(
          visualRef.current,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: visualRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        )
      }

      if (chipsRef.current) {
        const items = chipsRef.current.querySelectorAll('.about-chip')
        gsap.fromTo(
          items,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: chipsRef.current,
              start: 'top 88%',
              once: true,
            },
          }
        )
      }
    }, sectionRef)

    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-pad bg-white relative overflow-hidden"
    >
      {/* Decorative watermark placed behind section rather than competing with H2 */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-10 flex justify-center opacity-[0.06] overflow-hidden"
      >
        <TextMask
          as="span"
          className="font-heading text-[6rem] sm:text-[9rem] lg:text-[12rem] leading-none tracking-tight whitespace-nowrap"
        >
          PURE SHIELD
        </TextMask>
      </div>

      <div className="container-aqua relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Visual */}
          <div ref={visualRef} className="lg:col-span-5 relative">
            <div className="rounded-[24px] overflow-hidden shadow-xl border border-aqua/15 relative">
              <ResponsiveImage
                basePath="/images/ro-service"
                alt="RO technician testing borewell water TDS with digital TDS meter in Madhukarai, Coimbatore"
                width={1280}
                height={960}
                sizes="(max-width: 1024px) 100vw, 42vw"
              />

              <div className="hidden sm:block sm:absolute sm:bottom-4 sm:right-4 card-aqua p-4 max-w-[260px] bg-white/95 backdrop-blur">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-aqua/15 text-teal flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-heading text-h4 text-ink leading-tight">{BUSINESS.owner}</p>
                    <p className="text-meta text-muted mt-0.5">Founder &amp; Lead RO Specialist</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 sm:hidden card-aqua p-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-aqua/15 text-teal flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-heading text-h4 text-ink leading-tight">{BUSINESS.owner}</p>
                  <p className="text-meta text-muted mt-0.5">Founder &amp; Lead RO Specialist</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Story — aligned left & right to max-w-2xl */}
          <div className="lg:col-span-7">
            <div className="max-w-2xl">
              <SectionHeader
                eyebrow={t.about.tag}
                title={t.about.heading}
                animated="stagger"
                className="!mb-6"
              />

              <div className="space-y-4 text-body text-body">
                <ScrollReveal text={t.about.p1} />
                <p>
                  Led by <span className="font-semibold text-ink">{BUSINESS.owner}</span> with
                  hands-on expertise across domestic RO + UV + UF + Alkaline purifiers, water
                  softeners, and commercial RO plants, we test your source TDS first and give{' '}
                  <MarkerHighlight>transparent, zero-guesswork advice</MarkerHighlight>.
                </p>
              </div>

              <div
                ref={chipsRef}
                className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5 items-stretch"
              >
                {HIGHLIGHTS.map((item) => (
                  <div
                    key={item}
                    className="about-chip flex items-center gap-3 p-4 rounded-2xl bg-foam border border-aqua/15 text-[14px] font-medium leading-snug text-ink h-full"
                  >
                    <span className="w-8 h-8 rounded-full bg-white text-teal flex items-center justify-center shrink-0 shadow-xs">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 text-meta text-muted">
                <Droplets className="w-4 h-4 text-teal shrink-0" />
                <span>Based in {BUSINESS.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
