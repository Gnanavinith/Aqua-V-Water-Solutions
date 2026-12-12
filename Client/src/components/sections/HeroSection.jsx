import { useEffect, useRef } from 'react'
import { ArrowDownRight, ShieldCheck } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { BUSINESS, buildWhatsAppUrl } from '../../data/siteData'
import { useLanguage } from '../../context/LanguageContext'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { ensureGsapPlugins } from '../../lib/gsapConfig'
import { FloatingDecorIcons } from '../common/FloatingDecorIcons'
import { ResponsiveImage } from '../common/ResponsiveImage'
import {
  Extrude3D,
  MaskRise,
  RGBGlitch,
  RotatingWord,
  ScrambleDecode,
  Typewriter,
} from '../text'

export function HeroSection() {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const bgRef = useRef(null)

  useEffect(() => {
    if (reduced || !bgRef.current) return
    const { gsap } = ensureGsapPlugins()
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    })
    return () => ctx.revert()
  }, [reduced])

  const scrollToEnquiry = () => {
    const el = document.getElementById('enquiry')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const [firstWord, ...restWords] = t.hero.titleSuffix.split(' ')
  const secondLine = restWords.join(' ')

  return (
    <section id="hero" className="hero-section">
      {/* Parallax Background Photo + Left-to-Right Foam Gradient Overlay */}
      <div
        ref={bgRef}
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      >
        <ResponsiveImage
          basePath="/images/hero-water"
          alt="RO water purifier installation in Madhukarai, Coimbatore pouring pure alkaline drinking water"
          width={1280}
          height={720}
          sizes="100vw"
          eager
          fill
          imgClassName="hero-bg-img"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foam via-foam/90 to-foam/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-foam via-transparent to-white/35" />
      </div>

      {/* Decorative Wave Divider at Bottom (pointer-events: none, zero layout height) */}
      <div aria-hidden="true" className="hero-wave">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="w-[110%] h-full animate-wave"
        >
          <path
            d="M0,55 C240,110 480,10 720,60 C960,110 1200,15 1440,65 L1440,120 L0,120 Z"
            fill="rgba(10, 165, 201, 0.14)"
          />
          <path
            d="M0,85 C320,30 620,115 940,68 C1160,35 1320,82 1440,88 L1440,120 L0,120 Z"
            fill="rgba(126, 224, 208, 0.24)"
          />
        </svg>
      </div>

      {/* Absolutely Positioned Decorative Icons */}
      <FloatingDecorIcons />

      {/* Main Content Stack */}
      <div className="container-aqua relative z-10">
        <div className="hero-stack">
          {/* Small Badge Pill with ScrambleDecode */}
          <div className="hero-badge inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/85 backdrop-blur border border-aqua/25 shadow-sm">

            <ScrambleDecode
              text={t.hero.badge}
              className="text-[11px] sm:text-xs font-semibold text-deep truncate max-w-[72vw] sm:max-w-none"
            />
          </div>

          {/* Strictly 2-Line H1 */}
          <h1 className="hero-title">
            <span className="hero-line-1">
              <RotatingWord words={t.hero.words} className="text-aqua shrink-0" />
              <Extrude3D depthColor="#0B4F8A" className="text-deep shrink-0">
                {firstWord}
              </Extrude3D>
            </span>
            <MaskRise as="span" immediate className="hero-line-2">
              {secondLine}
            </MaskRise>
          </h1>

          {/* Reserved-Height Typewriter Subtext (prevents CLS) */}
          <div className="hero-subtext">
            <span aria-hidden="true" className="invisible block select-none">
              {t.hero.subline}
            </span>
            <div className="absolute inset-0">
              <Typewriter text={t.hero.subline} speed={24} />
            </div>
          </div>

          {/* CTAs (right-padded on small screens so bottom-right FABs never overlap) */}
          <div className="flex flex-wrap items-center gap-3 pr-14 sm:pr-0">
            <button
              type="button"
              onClick={scrollToEnquiry}
              className="hero-cta bg-grad-water text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition cursor-pointer"
            >
              <RGBGlitch text={t.hero.bookDemo}>{t.hero.bookDemo}</RGBGlitch>
              <ArrowDownRight className="w-4 h-4 shrink-0" />
            </button>

            <a
              href={buildWhatsAppUrl({ service: 'Free TDS Water Check / Demo' })}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta bg-white text-ink border border-deep/20 shadow-sm hover:border-whatsapp hover:text-deep transition"
            >
              <FaWhatsapp className="w-4 h-4 text-whatsapp shrink-0" />
              <span>{t.hero.chatWhatsapp}</span>
            </a>
          </div>

          {/* Compact Single-Line Info Row (right-padded on small screens; Owner hidden < sm) */}
          <div className="w-full flex flex-wrap sm:flex-nowrap items-center gap-x-4 sm:gap-x-6 gap-y-1 pr-14 sm:pr-0 text-xs sm:text-sm text-ink/80">
            <span className="hidden sm:inline whitespace-nowrap">
              <strong className="text-deep">Owner:</strong> {BUSINESS.owner}
            </span>
            <span className="whitespace-nowrap">
              <strong className="text-deep">Call:</strong>{' '}
              <a
                href={BUSINESS.phoneHref}
                className="underline decoration-aqua/50 hover:text-aqua"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </span>
            <span className="whitespace-nowrap">
              <strong className="text-deep">Hours:</strong> {BUSINESS.hours}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
