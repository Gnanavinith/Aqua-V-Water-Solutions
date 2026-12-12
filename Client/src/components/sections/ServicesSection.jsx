import { useState } from 'react'
import {
  Check,
  Droplets,
  Filter,
  Settings2,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { buildWhatsAppUrl } from '../../data/siteData'
import { FaWhatsapp } from 'react-icons/fa'
import { useLanguage } from '../../context/LanguageContext'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { ResponsiveImage } from '../common/ResponsiveImage'
import { MaskRise, ScrambleDecode } from '../text'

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
    setTilt({ rx: -y * 6, ry: x * 6 })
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
      className="card-aqua overflow-hidden flex flex-col justify-between group hover:shadow-xl"
    >
      <div>
        <div className="relative">
          <ResponsiveImage
            basePath={service.image || '/images/ro-purifier'}
            alt={service.title}
            width={1280}
            height={960}
            sizes="(max-width: 768px) 100vw, 33vw"
            imgClassName="group-hover:scale-105 transition-transform duration-500"
          />
          {service.badge && (
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold bg-ink/85 text-mint backdrop-blur">
              {service.badge}
            </span>
          )}
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs uppercase tracking-[0.16em] text-aqua font-semibold">
              {service.category}
            </span>
            <span className="w-10 h-10 rounded-xl bg-foam border border-aqua/20 text-deep flex items-center justify-center group-hover:bg-aqua group-hover:text-white group-hover:rotate-6 transition-all duration-300">
              <Icon className="w-5 h-5" />
            </span>
          </div>

          <h3 className="font-heading text-2xl text-ink">{service.title}</h3>
          <p className="mt-2.5 text-sm text-ink/80 leading-relaxed">{service.description}</p>

          {Array.isArray(service.features) && service.features.length > 0 && (
            <ul className="mt-4 space-y-1.5 text-xs text-deep/90">
              {service.features.map((feat) => (
                <li key={feat} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-aqua shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3 border-t border-aqua/10">
        <span className="text-xs text-ink/60">Coimbatore · Madhukarai · Pollachi</span>
        <a
          href={buildWhatsAppUrl({
            service: service.title || service.whatsappService || 'RO service',
          })}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-whatsapp/12 text-ink hover:bg-whatsapp hover:text-white text-xs font-semibold transition-colors shrink-0"
        >
          <FaWhatsapp className="w-3.5 h-3.5 text-whatsapp group-hover:text-current" />
          Quick Enquiry
        </a>
      </div>
    </article>
  )
}

export function ServicesSection({ services = [] }) {
  const { t } = useLanguage()

  return (
    <section id="services" className="section-pad bg-foam relative">
      <div className="container-aqua">
        <div className="max-w-2xl mb-12">
          <p className="text-xs uppercase tracking-[0.22em] text-aqua font-semibold mb-2">
            <ScrambleDecode text={t.sections.servicesTag} />
          </p>
          <MaskRise
            as="h2"
            className="font-heading text-ink"
            style={{ fontSize: 'var(--text-h2)' }}
          >
            {t.sections.servicesTitle}
          </MaskRise>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((service) => (
            <ServiceCard key={service._id || service.slug || service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}
