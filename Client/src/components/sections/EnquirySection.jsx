import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { BUSINESS } from '../../data/siteData'
import { useLanguage } from '../../context/LanguageContext'
import { EnquiryForm } from '../common/EnquiryForm'
import { MaskRise, ScrambleDecode } from '../text'

export function EnquirySection({ initialService = 'RO service' }) {
  const { t } = useLanguage()

  return (
    <section id="enquiry" className="section-pad bg-white relative overflow-hidden">
      <div className="container-aqua">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.22em] text-aqua font-semibold mb-2">
              <ScrambleDecode text={t.sections.enquiryTag} />
            </p>
            <MaskRise
              as="h2"
              className="font-heading text-ink mb-4"
              style={{ fontSize: 'var(--text-h2)' }}
            >
              {t.sections.enquiryTitle}
            </MaskRise>
            <p className="text-ink/80 mb-8">
              Submit your details below. Your enquiry is logged safely and opens directly on
              WhatsApp with {BUSINESS.owner} for instant scheduling across Coimbatore, Madhukarai,
              and Pollachi.
            </p>

            <div className="space-y-4">
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-4 p-4 rounded-2xl bg-foam border border-aqua/15 hover:border-aqua transition"
              >
                <span className="w-11 h-11 rounded-full bg-deep text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-xs text-ink/65 block">Call Direct</span>
                  <span className="font-heading text-xl text-ink">{BUSINESS.phoneDisplay}</span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-foam border border-aqua/15">
                <span className="w-11 h-11 rounded-full bg-aqua text-white flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-xs text-ink/65 block">Working Hours</span>
                  <span className="font-heading text-lg text-ink">{BUSINESS.hoursFull}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-foam border border-aqua/15">
                <span className="w-11 h-11 rounded-full bg-mint/40 text-ink flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-xs text-ink/65 block">Office</span>
                  <span className="text-sm text-ink">{BUSINESS.address}</span>
                </div>
              </div>

              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-foam border border-aqua/15 hover:border-aqua transition"
              >
                <span className="w-11 h-11 rounded-full bg-deep/10 text-deep flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-xs text-ink/65 block">Email</span>
                  <span className="text-sm text-ink">{BUSINESS.email}</span>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm initialService={initialService} />
          </div>
        </div>
      </div>
    </section>
  )
}
