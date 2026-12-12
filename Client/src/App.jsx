import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import { LanguageProvider } from './context/LanguageContext'
import { useReducedMotion } from './hooks/useReducedMotion'
import { ensureGsapPlugins } from './lib/gsapConfig'
import { Preloader } from './components/common/Preloader'
import { Navbar } from './components/common/Navbar'
import { Footer } from './components/common/Footer'
import { FloatingActions } from './components/common/FloatingActions'
import { EnquiryPopup } from './components/common/EnquiryPopup'

const HomePage = lazy(() => import('./pages/HomePage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const DevEffectsPage = lazy(() => import('./pages/DevEffectsPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function PageTransition({ children }) {
  const reduced = useReducedMotion()
  if (reduced) return <>{children}</>
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  )
}

function AppShell() {
  const location = useLocation()
  const reduced = useReducedMotion()

  // Lenis smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    if (reduced) return
    const { gsap, ScrollTrigger } = ensureGsapPlugins()
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [reduced])

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="min-h-screen flex flex-col bg-foam text-ink">
      <Preloader />
      <Navbar />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center text-deep/70">
              Loading Aqua V Water Solutions...
            </div>
          }
        >
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <PageTransition>
                    <HomePage />
                  </PageTransition>
                }
              />
              <Route
                path="/services"
                element={
                  <PageTransition>
                    <ServicesPage />
                  </PageTransition>
                }
              />
              <Route
                path="/gallery"
                element={
                  <PageTransition>
                    <GalleryPage />
                  </PageTransition>
                }
              />
              <Route
                path="/contact"
                element={
                  <PageTransition>
                    <ContactPage />
                  </PageTransition>
                }
              />
              <Route
                path="/dev/effects"
                element={
                  <PageTransition>
                    <DevEffectsPage />
                  </PageTransition>
                }
              />
              <Route
                path="*"
                element={
                  <PageTransition>
                    <NotFoundPage />
                  </PageTransition>
                }
              />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer />
      <FloatingActions />
      <EnquiryPopup />
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </LanguageProvider>
  )
}
