import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa'
import { BUSINESS, buildWhatsAppUrl } from '../../data/siteData'

const LINK =
  'text-white/80 hover:text-mint focus-visible:text-mint transition-colors duration-200'

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services & Purifiers' },
  { to: '/gallery', label: 'Installation Gallery' },
  { to: '/contact', label: 'Contact & Enquiry' },
]

// Point these at real anchors/pages when you have them (e.g. /services#amc)
const SERVICE_LINKS = [
  { to: '/services', label: 'RO + UV + UF + Alkaline Purifiers' },
  { to: '/services', label: 'RO Service & AMC' },
  { to: '/services', label: 'Water Softeners' },
  { to: '/services', label: 'Commercial RO Plants' },
  { to: '/services', label: 'Filter & Membrane Replacement' },
]

// Optional: set to { name: 'Zeonhub Digital', url: 'https://…' } to show a credit, or null to hide
const CREDIT = null

/* Open / closed status in Indian time, refreshed every minute */
function useOpenNow(openHour = 8, closeHour = 20) {
  const [open, setOpen] = useState(null)
  useEffect(() => {
    const calc = () => {
      const hour = Number(
        new Intl.DateTimeFormat('en-GB', {
          hour: 'numeric',
          hourCycle: 'h23',
          timeZone: 'Asia/Kolkata',
        }).format(new Date()),
      )
      setOpen(hour >= openHour && hour < closeHour)
    }
    calc()
    const id = setInterval(calc, 60000)
    return () => clearInterval(id)
  }, [openHour, closeHour])
  return open
}

function FooterHeading({ children }) {
  return <h3 className="text-eyebrow text-mint mb-5">{children}</h3>
}

export function Footer() {
  const year = new Date().getFullYear()
  const isOpen = useOpenNow()
  const social = BUSINESS.social || {} // { facebook, instagram } – rendered only if set

  return (
    <footer className="bg-ink text-white overflow-x-clip" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        {BUSINESS.name} footer
      </h2>

      {/* Soft top accent line */}
      <div aria-hidden="true" className="h-px bg-gradient-to-r from-transparent via-mint/40 to-transparent" />

      <div className="container-aqua pt-16">
        {/* ── CTA band ── */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-deep/60 to-ink p-8 md:p-10">
          <div className="max-w-xl">
            <p className="text-eyebrow text-mint">Free TDS water check</p>
            <p className="mt-2 font-heading text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight text-white">
              Need RO service or a new purifier today?
            </p>
            <p className="mt-2 text-small text-white/75">
              Same-day technicians across Madhukarai, Coimbatore and Pollachi.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={BUSINESS.phoneHref}
              className="btn-shine inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-white text-ink text-[15px] font-semibold hover:shadow-lg transition"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={buildWhatsAppUrl({ service: 'RO water care' })}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-whatsapp text-white text-[15px] font-semibold hover:shadow-lg transition"
            >
              <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* ── Main columns (12-col grid, same container as the rest of the site) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-x-8 gap-y-12 py-14">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-4">
            <Link to="/" aria-label={`${BUSINESS.name} – Home`} className="inline-block">
              <img
                src="/aqua-v-professional-logo/aqua-v-professional-logo/svg/04-horizontal-on-dark.svg"
                alt={BUSINESS.name}
                width="331"
                height="100"
                loading="lazy"
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 text-small text-white/75 max-w-sm">
              RO water purifier sales, RO plant service &amp; AMC, UV + UF + Alkaline systems and
              whole-house water softeners, led by {BUSINESS.owner}.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {social.facebook && (
                <a
                  href={social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-11 h-11 rounded-full border border-white/20 text-white/80 flex items-center justify-center hover:border-mint hover:text-mint transition"
                >
                  <FaFacebookF className="w-4 h-4" />
                </a>
              )}
              {social.instagram && (
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-11 h-11 rounded-full border border-white/20 text-white/80 flex items-center justify-center hover:border-mint hover:text-mint transition"
                >
                  <FaInstagram className="w-4 h-4" />
                </a>
              )}
              <a
                href={buildWhatsAppUrl({ service: 'RO water care' })}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-11 h-11 rounded-full border border-white/20 text-white/80 flex items-center justify-center hover:border-whatsapp hover:text-whatsapp transition"
              >
                <FaWhatsapp className="w-[18px] h-[18px]" />
              </a>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Find us on Google Maps"
                className="w-11 h-11 rounded-full border border-white/20 text-white/80 flex items-center justify-center hover:border-mint hover:text-mint transition"
              >
                <FaMapMarkerAlt className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <nav className="md:col-span-2" aria-label="Quick links">
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="space-y-3 text-small">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className={LINK}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav className="md:col-span-3" aria-label="Our services">
            <FooterHeading>Our Services</FooterHeading>
            <ul className="space-y-3 text-small">
              {SERVICE_LINKS.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className={LINK}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="md:col-span-3">
            <FooterHeading>Contact Us</FooterHeading>
            <address className="not-italic">
              <ul className="space-y-4 text-small text-white/80">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-mint shrink-0 mt-1" aria-hidden="true" />
                  <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
                    {BUSINESS.address}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-mint shrink-0" aria-hidden="true" />
                  <a href={BUSINESS.phoneHref} className={LINK}>
                    {BUSINESS.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <FaWhatsapp className="w-4 h-4 text-whatsapp shrink-0" aria-hidden="true" />
                  <a
                    href={buildWhatsAppUrl({ service: 'RO water care' })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK}
                  >
                    {BUSINESS.whatsappDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-mint shrink-0" aria-hidden="true" />
                  <a href={`mailto:${BUSINESS.email}`} className={`${LINK} break-all`}>
                    {BUSINESS.email}
                  </a>
                </li>
              </ul>
            </address>

            <div className="mt-6 pt-5 border-t border-white/10">
              <p className="flex items-center gap-3 text-small text-white/80">
                <Clock className="w-4 h-4 text-mint shrink-0" aria-hidden="true" />
                <span>{BUSINESS.hoursFull}</span>
              </p>
              {isOpen !== null && (
                <p
                  className={`mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-meta font-semibold ${
                    isOpen ? 'bg-whatsapp/15 text-[#5BE38D]' : 'bg-white/10 text-white/70'
                  }`}
                  role="status"
                >
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    {isOpen && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-whatsapp opacity-60" />
                    )}
                    <span
                      className={`relative inline-flex h-2 w-2 rounded-full ${
                        isOpen ? 'bg-whatsapp' : 'bg-white/50'
                      }`}
                    />
                  </span>
                  {isOpen ? 'Open now · closes 8 PM' : 'Closed now · opens 8 AM'}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* ── Areas served (plain text: good for local SEO) ── */}
        <div className="border-t border-white/10 py-6 text-small text-white/70">
          <span className="font-semibold text-white/90">Areas we serve: </span>
          {BUSINESS.serviceAreas.join(' · ')}
        </div>

        {/* ── Bottom bar ── */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-2 border-t border-white/10 py-6 text-meta text-white/65">
          <p>
            © {year} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="text-center md:text-right">
            {BUSINESS.tagline} · RO Water Purifier Sales &amp; Service, Madhukarai, Coimbatore
            {CREDIT && (
              <>
                {' · '}
                Website by{' '}
                {CREDIT.url ? (
                  <a href={CREDIT.url} target="_blank" rel="noopener noreferrer" className={LINK}>
                    {CREDIT.name}
                  </a>
                ) : (
                  CREDIT.name
                )}
              </>
            )}
          </p>
        </div>
      </div>
    </footer>
  )
}