import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { BUSINESS, buildWhatsAppUrl } from '../../data/siteData'
import { useLanguage } from '../../context/LanguageContext'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SquiggleUnderline } from '../text'

const EASE = [0.22, 1, 0.36, 1]
const CLOSED_CLIP = 'circle(0% at 92% 5%)'
const OPEN_CLIP = 'circle(150% at 92% 5%)'

/* Small magnetic wrapper: element gently follows the cursor */
function Magnetic({ children, strength = 0.28, disabled = false }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 })

  const onMove = (e) => {
    if (disabled || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="inline-flex"
    >
      {children}
    </motion.div>
  )
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState(null)
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const location = useLocation()

  const links = [
    { to: '/', label: t.nav.home },
    { to: '/services', label: t.nav.services },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/contact', label: t.nav.contact },
  ]

  /* Scroll progress bar */
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  /* Hide on scroll down, show on scroll up, shadow after small scroll */
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 12)
    if (reduced || menuOpen) return
    if (y > prev && y > 160) setHidden(true)
    else if (y < prev) setHidden(false)
  })

  /* Close the menu on route change */
  useEffect(() => {
    setMenuOpen(false)
    setHidden(false)
  }, [location.pathname])

  /* Lock body scroll + Escape to close while the menu is open */
  useEffect(() => {
    if (!menuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  /* Staggered entrance props */
  const enter = (i) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: -14 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.2 + i * 0.07, duration: 0.5, ease: EASE },
        }

  return (
    <>
      <motion.header
        initial={reduced ? false : { y: -90, opacity: 0 }}
        animate={{ y: hidden ? '-100%' : '0%', opacity: 1 }}
        transition={{ duration: 0.45, ease: EASE }}
        onFocusCapture={() => setHidden(false)}
        className={`sticky top-0 z-50 h-[var(--nav-h)] border-b border-aqua/15 backdrop-blur-lg transition-[background-color,box-shadow] duration-300 ${
          scrolled
            ? 'bg-white/95 shadow-[0_10px_30px_-14px_rgba(11,79,138,0.3)]'
            : 'bg-white/85'
        }`}
      >
        {/* 3-column grid on lg+ so navigation links are truly centered */}
        <div className="container-aqua flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center h-full gap-4">
          {/* Logo */}
          <motion.div {...enter(0)} className="justify-self-start">
            <Link
              to="/"
              className="nav-logo flex items-center shrink-0 focus-visible:outline-teal"
              aria-label="Aqua V Water Solutions Home"
            >
              <img
                src="/aqua-v-professional-logo/aqua-v-professional-logo/svg/02-horizontal-with-tagline.svg"
                alt="Aqua V Water Solutions — Pure Shield Technology"
                width="331"
                height="108"
                className="nav-drop h-12 md:h-14 w-auto object-contain"
              />
            </Link>
          </motion.div>

          {/* Desktop Nav (15px Manrope 500, active 600) */}
          <nav
            className="hidden lg:flex items-center gap-1 justify-self-center"
            aria-label="Primary"
            onMouseLeave={() => setHovered(null)}
          >
            {links.map((item, i) => (
              <motion.div key={item.to} {...enter(i + 1)}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onMouseEnter={() => setHovered(item.to)}
                  onFocus={() => setHovered(item.to)}
                  className={({ isActive }) =>
                    `relative block px-4 py-2 text-[15px] transition-colors duration-200 ${
                      isActive ? 'text-deep font-semibold' : 'text-ink font-medium hover:text-deep'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {hovered === item.to && (
                        <motion.span
                          layoutId="nav-hover-pill"
                          className="absolute inset-0 rounded-full bg-aqua/10"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span
                        className={`relative z-10 inline-block transition-transform duration-300 ${
                          hovered === item.to ? '-translate-y-0.5' : ''
                        }`}
                      >
                        {isActive ? (
                          <SquiggleUnderline>{item.label}</SquiggleUnderline>
                        ) : (
                          item.label
                        )}
                      </span>
                    </>
                  )}
                </NavLink>
              </motion.div>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-2.5 justify-self-end">
            <motion.div {...enter(5)}>
              <Magnetic disabled={reduced}>
                <a
                  href={BUSINESS.phoneHref}
                  className="btn-shine btn-ring inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-deep/20 bg-foam text-ink text-[14px] font-semibold hover:border-teal hover:text-deep hover:shadow-md transition"
                >
                  <Phone className="w-4 h-4 text-teal" />
                  <span>{t.nav.callNow}</span>
                </a>
              </Magnetic>
            </motion.div>

            <motion.div {...enter(6)}>
              <Magnetic disabled={reduced}>
                <a
                  href={buildWhatsAppUrl({ service: 'RO purifier or service' })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine btn-wa inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-whatsapp text-white text-[14px] font-semibold shadow-sm hover:shadow-lg hover:brightness-95 transition"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>{t.nav.whatsapp}</span>
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2 justify-self-end">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="w-11 h-11 rounded-xl bg-foam text-ink border border-aqua/20 flex items-center justify-center"
            >
              <Menu className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Scroll progress bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="absolute left-0 bottom-0 h-[3px] w-full origin-left bg-gradient-to-r from-deep via-aqua to-mint"
        />
      </motion.header>

      {/* Mobile menu lives OUTSIDE the header */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: CLOSED_CLIP }}
            animate={{ clipPath: OPEN_CLIP }}
            exit={{ clipPath: CLOSED_CLIP }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[80] bg-ink text-white flex flex-col justify-between p-6 md:hidden overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 w-72 h-72 rounded-full bg-aqua/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 bottom-10 w-72 h-72 rounded-full bg-mint/15 blur-3xl"
            />

            <div className="relative flex items-center justify-between">
              <img
                src="/aqua-v-professional-logo/aqua-v-professional-logo/svg/04-horizontal-on-dark.svg"
                alt="Aqua V Water Solutions"
                width="331"
                height="100"
                className="h-12 w-auto object-contain"
              />
              <motion.button
                type="button"
                whileTap={{ scale: 0.85, rotate: 90 }}
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-11 h-11 rounded-xl bg-white/10 text-white flex items-center justify-center"
              >
                <X className="w-6 h-6" />
              </motion.button>
            </div>

            <nav className="relative flex flex-col gap-4 my-auto" aria-label="Mobile Navigation">
              {links.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.25 + idx * 0.08, duration: 0.5, ease: EASE }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `group flex items-baseline gap-4 font-heading text-4xl transition-colors ${
                        isActive ? 'text-mint' : 'text-white hover:text-mint'
                      }`
                    }
                  >
                    <span className="font-sans text-meta text-white/65 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="transition-transform duration-300 group-hover:translate-x-2">
                      {item.label}
                    </span>
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <motion.div
              className="relative flex flex-col gap-3"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.6, duration: 0.5, ease: EASE }}
            >
              <a
                href={BUSINESS.phoneHref}
                className="btn-shine btn-ring w-full py-3.5 rounded-full bg-white text-ink text-center font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition"
              >
                <Phone className="w-4 h-4 text-deep" />
                {t.nav.callNow}: {BUSINESS.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl({ service: 'RO purifier or service' })}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine w-full py-3.5 rounded-full bg-whatsapp text-white text-center font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition"
              >
                <FaWhatsapp className="w-4 h-4" />
                {t.nav.whatsapp}: {BUSINESS.whatsappDisplay}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
