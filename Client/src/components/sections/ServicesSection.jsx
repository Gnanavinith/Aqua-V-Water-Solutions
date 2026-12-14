import { useState } from 'react'
import {
  Check,
  Droplets,
  Filter,
  MapPin,
  Phone,
  Settings2,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { BUSINESS, SUPPORTED_BRANDS, buildWhatsAppUrl } from '../../data/siteData'
import { useLanguage } from '../../context/LanguageContext'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { ResponsiveImage } from '../common/ResponsiveImage'
import { SectionHeader } from '../common/SectionHeader'

const ICONS = {
  Droplets,
  Wrench,
  ShieldCheck,
  Sparkles,
  Settings2,
  Filter,
}

function ServiceCard({ service }) {
  const reduced = useReducedMotion()
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const Icon = ICONS[service.icon] || Droplets

  const onMove = (e) => {
    if (reduced || e.pointerType === 'touch') return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -y * 5, ry: x * 5 })
  }

  return (
    <article
      onPointerMove={onMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: reduced
          ? 'none'
          : `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.25s ease-out',
      }}
      className="card-aqua overflow-hidden flex flex-col h-full group hover:shadow-xl"
    >
      <div className="relative">
        <ResponsiveImage
          basePath={service.image || '/images/ro-purifier'}
          alt={service.title}
          width={1280}
          height={800}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          imgClassName="group-hover:scale-105 transition-transform duration-500"
        />
        {service.badge && (
          <span className="absolute top-3 left-3 sm:top-4 sm:left-4 px-3 py-1 rounded-full text-meta font-semibold bg-ink/90 text-mint backdrop-blur">
            {service.badge}
          </span>
        )}
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3">
          <span className="text-eyebrow text-teal">{service.category}</span>
          <span className="w-10 h-10 rounded-xl bg-foam border border-aqua/20 text-deep flex items-center justify-center shrink-0 group-hover:bg-teal group-hover:text-white group-hover:rotate-6 transition-all duration-300">
            <Icon className="w-5 h-5" />
          </span>
        </div>

        <h3 className="font-heading text-h3 text-ink">{service.title}</h3>
        <p className="mt-2 sm:mt-2.5 text-small text-body">{service.description}</p>

        {Array.isArray(service.features) && service.features.length > 0 && (
          <ul className="mt-4 space-y-1.5 text-small text-body">
            {service.features.map((feat) => (
              <li key={feat} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-teal shrink-0" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-5">
          <div className="pt-4 border-t border-aqua/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-meta text-muted">
              <MapPin className="w-4 h-4 text-teal shrink-0" />
              <span>3 service areas</span>
            </span>
            <a
              href={buildWhatsAppUrl({
                service: service.title || service.whatsappService || 'RO service',
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-4 rounded-full bg-whatsapp/15 text-ink hover:bg-whatsapp hover:text-white text-[14px] font-semibold transition-colors shrink-0"
            >
              <FaWhatsapp className="w-4 h-4 text-whatsapp group-hover:text-current" />
              <span>Quick Enquiry</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

export function ServicesSection({ services = [] }) {
  const { t } = useLanguage()
  const [selectedBrand, setSelectedBrand] = useState(SUPPORTED_BRANDS[0].name)

  return (
    <section id="services" className="section-pad bg-foam relative">
      <div className="container-aqua">
        <SectionHeader
          eyebrow={t.sections.servicesTag}
          title={t.sections.servicesTitle}
          animated="fade"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {services.map((service) => (
            <ServiceCard key={service._id || service.slug || service.title} service={service} />
          ))}
        </div>

        {/* Multi-Brand RO Service & Spares Band */}
        <div className="mt-8 sm:mt-12 card-aqua p-5 sm:p-8 lg:p-10 bg-white flex flex-col">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6 sm:mb-8">
            <div className="max-w-2xl">
              <p className="text-eyebrow text-teal mb-2.5">All-Brand RO Support</p>
              <h3
                className="font-heading text-ink"
                style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.125rem)', lineHeight: 1.18 }}
              >
                Multi-Brand RO Water Purifier Service &amp; Genuine Spares
              </h3>
              <p className="mt-2.5 text-small text-body max-w-[60ch]">
                Tap your purifier brand below for same-day doorstep RO repair, filter &amp; membrane
                replacement, or AMC across Coimbatore, Madhukarai, and Pollachi.
              </p>
            </div>

            {/* Desktop CTAs inline with heading; on mobile shown cleanly below brand grid */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border border-deep/20 bg-foam text-ink text-[14px] font-semibold hover:border-teal hover:text-deep transition"
              >
                <Phone className="w-4 h-4 text-teal" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl({
                  service: `${selectedBrand} RO Service / Filter Change`,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-whatsapp text-white text-[14px] font-semibold shadow-sm hover:brightness-95 transition"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>Book {selectedBrand} Service</span>
              </a>
            </div>
          </div>

          {/* Brand Grid */}
          <div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 sm:gap-3"
            role="group"
            aria-label="Supported RO purifier brands"
          >
            {SUPPORTED_BRANDS.map((brand) => {
              const active = selectedBrand === brand.name
              return (
                <button
                  key={brand.name}
                  type="button"
                  onClick={() => setSelectedBrand(brand.name)}
                  aria-pressed={active}
                  className={`min-h-[58px] sm:min-h-[64px] px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-center ${
                    active
                      ? 'bg-ink text-white border-ink shadow-md'
                      : 'bg-foam text-ink border-aqua/20 hover:border-teal hover:bg-white'
                  }`}
                >
                  <span className="font-heading text-[16px] sm:text-h4 leading-tight">
                    {brand.name}
                  </span>
                  <span className={`text-meta mt-0.5 ${active ? 'text-mint' : 'text-muted'}`}>
                    {brand.note}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Mobile / Tablet CTAs directly under brand selection so tapped brand updates CTA right in view */}
          <div className="mt-6 flex flex-col sm:flex-row lg:hidden items-stretch sm:items-center gap-3">
            <a
              href={buildWhatsAppUrl({
                service: `${selectedBrand} RO Service / Filter Change`,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full bg-whatsapp text-white text-[15px] font-semibold shadow-sm hover:brightness-95 transition"
            >
              <FaWhatsapp className="w-4 h-4" />
              <span>Book {selectedBrand} Service</span>
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border border-deep/20 bg-foam text-ink text-[14px] font-semibold hover:border-teal hover:text-deep transition"
            >
              <Phone className="w-4 h-4 text-teal" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
