import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa'
import { BUSINESS, buildWhatsAppUrl } from '../../data/siteData'
import { OutlineToFill } from '../text'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const year = CURRENT_YEAR

  return (
    <footer className="bg-ink text-white pt-16 pb-8 border-t border-mint/10 overflow-hidden">
      <div className="container-aqua">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div>
            <img
              src="/aqua-v-professional-logo/aqua-v-professional-logo/svg/04-horizontal-on-dark.svg"
              alt={BUSINESS.name}
              width="331"
              height="100"
              loading="lazy"
              className="h-14 w-auto object-contain"
            />
            <p className="text-xs uppercase tracking-[0.2em] text-aqua mt-2">
              {BUSINESS.tagline}
            </p>
            <p className="mt-3 text-sm text-white/75 leading-relaxed">
              RO water purifier sales, RO plant service &amp; AMC, UV + UF + Alkaline systems,
              and whole-house water softeners led by {BUSINESS.owner}.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/" className="hover:text-mint transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-mint transition-colors">
                  Services &amp; Purifiers
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-mint transition-colors">
                  Installation Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-mint transition-colors">
                  Book Free Water Test
                </Link>
              </li>
              <li>
                <Link to="/dev/effects" className="hover:text-mint transition-colors">
                  Text Effects Showcase
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-lg text-white mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-aqua shrink-0 mt-1" />
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-mint transition-colors"
                >
                  {BUSINESS.address}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-aqua shrink-0" />
                <a href={BUSINESS.phoneHref} className="hover:text-mint transition-colors">
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FaWhatsapp className="w-4 h-4 text-whatsapp shrink-0" />
                <a
                  href={buildWhatsAppUrl({ service: 'RO water care' })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-mint transition-colors"
                >
                  WhatsApp: {BUSINESS.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-aqua shrink-0" />
                <a href={`mailto:${BUSINESS.email}`} className="hover:text-mint transition-colors">
                  {BUSINESS.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Service Hours & Areas */}
          <div>
            <h3 className="font-heading text-lg text-white mb-4">Hours &amp; Coverage</h3>
            <p className="flex items-center gap-2 text-sm text-mint">
              <Clock className="w-4 h-4 shrink-0" />
              <span>{BUSINESS.hoursFull}</span>
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {BUSINESS.serviceAreas.map((area) => (
                <span
                  key={area}
                  className="px-3 py-1 rounded-full text-xs bg-white/10 text-white/90 border border-white/10"
                >
                  {area}
                </span>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#facebook"
                aria-label="Facebook"
                title="Facebook"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 text-white/80 flex items-center justify-center hover:border-aqua hover:text-mint hover:bg-aqua/10 transition"
              >
                <FaFacebookF className="w-4 h-4" />
              </a>
              <a
                href="#instagram"
                aria-label="Instagram"
                title="Instagram"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 text-white/80 flex items-center justify-center hover:border-aqua hover:text-mint hover:bg-aqua/10 transition"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps Location"
                title="Google Maps Location"
                className="w-10 h-10 rounded-full border border-aqua/40 bg-aqua/10 text-mint flex items-center justify-center hover:bg-aqua hover:text-white transition"
              >
                <FaMapMarkerAlt className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Giant Outline-to-Fill Brand Watermark */}
        <div className="py-8 text-center">
          <OutlineToFill
            text="AQUA V WATER SOLUTIONS"
            strokeColor="rgba(126, 224, 208, 0.38)"
            fillColor="rgba(10, 165, 201, 0.28)"
            className="font-heading text-3xl sm:text-5xl md:text-7xl tracking-tight"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/60 pt-4 border-t border-white/10">
          <p>
            © {year} {BUSINESS.name}. All rights reserved.
          </p>
          <p>RO Water Purifier Sales &amp; Service · Madhukarai, Coimbatore</p>
        </div>
      </div>
    </footer>
  )
}
