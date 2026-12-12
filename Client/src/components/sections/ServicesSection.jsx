import { useState } from 'react'
import {
  Check,
  Droplets,
  Filter,
  MapPin,
  Settings2,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { buildWhatsAppUrl } from '../../data/siteData'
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
    if (reduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -y * 5, ry: x * 5 })
  }

  return (
    <article
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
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
          sizes="(max-width: 768px) 100vw, 33vw"
          imgClassName="group-hover:scale-105 transition-transform duration-500"
        />
        {service.badge && (
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-meta font-semibold bg-ink/90 text-mint backdrop-blur">
            {service.badge}
          </span>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-eyebrow text-teal">{service.category}</span>
          <span className="w-10 h-10 rounded-xl bg-foam border border-aqua/20 text-deep flex items-center justify-center shrink-0 group-hover:bg-teal group-hover:text-white group-hover:rotate-6 transition-all duration-300">
            <Icon className="w-5 h-5" />
          </span>
        </div>

        <h3 className="font-heading text-h3 text-ink">{service.title}</h3>
        <p className="mt-2.5 text-small text-body">{service.description}</p>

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

        <div className="mt-auto pt-4 border-t border-aqua/15 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-meta text-muted truncate">
            <MapPin className="w-3.5 h-3.5 text-teal shrink-0" />
            <span>3 service areas</span>
          </span>
          <a
            href={buildWhatsAppUrl({
              service: service.title || service.whatsappService || 'RO service',
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-whatsapp/15 text-ink hover:bg-whatsapp hover:text-white text-[14px] font-semibold transition-colors shrink-0"
          >
            <FaWhatsapp className="w-4 h-4 text-whatsapp group-hover:text-current" />
            Quick Enquiry
          </a>
        </div>
      </div>
    </article>
  )
}

export function ServicesSection({ services = [] }) {
  const { t } = useLanguage()

  return (
    <section id="services" className="section-pad bg-foam relative">
      <div className="container-aqua">
        <SectionHeader
          eyebrow={t.sections.servicesTag}
          title={t.sections.servicesTitle}
          animated="fade"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service._id || service.slug || service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}
