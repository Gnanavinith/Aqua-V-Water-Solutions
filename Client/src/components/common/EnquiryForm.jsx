import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { motion } from 'framer-motion'
import { buildWhatsAppUrl } from '../../data/siteData'
import { useLanguage } from '../../context/LanguageContext'

const INDIAN_PHONE_REGEX = /^[6-9]\d{9}$/

export function EnquiryForm({ initialService = 'RO service', compact = false }) {
  const { t } = useLanguage()
  const [form, setForm] = useState({
    name: '',
    phone: '',
    area: 'Coimbatore',
    service: initialService,
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | success
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState('')

  const validate = () => {
    const next = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).'
    }
    const cleanedPhone = form.phone.replace(/\D/g, '').slice(-10)
    if (!INDIAN_PHONE_REGEX.test(cleanedPhone)) {
      next.phone = 'Enter a valid 10-digit Indian mobile number (starts with 6–9).'
    }
    if (!form.area) next.area = 'Please select your area.'
    if (!form.service) next.service = 'Please select a service.'
    setErrors(next)
    return Object.keys(next).length === 0 ? cleanedPhone : null
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validPhone = validate()
    if (!validPhone) return

    const payload = {
      name: form.name.trim(),
      phone: validPhone,
      area: form.area,
      service: form.service,
      message: form.message.trim(),
    }

    const waUrl = buildWhatsAppUrl(payload)
    setLastWhatsappUrl(waUrl)
    setStatus('success')
    window.open(waUrl, '_blank', 'noopener,noreferrer')
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-aqua p-8 text-center"
      >
        <div className="mx-auto w-16 h-16 rounded-full bg-whatsapp/15 text-whatsapp flex items-center justify-center mb-4">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <h3 className="font-heading text-2xl text-ink">{t.form.successTitle}</h3>
        <p className="mt-2 text-body text-small">{t.form.successDesc}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={lastWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-whatsapp text-white text-sm font-medium hover:brightness-95"
          >
            <FaWhatsapp className="w-4 h-4" />
            Open WhatsApp Again
          </a>
          <button
            type="button"
            onClick={() => {
              setForm({
                name: '',
                phone: '',
                area: 'Coimbatore',
                service: initialService,
                message: '',
              })
              setStatus('idle')
            }}
            className="px-5 py-2.5 rounded-full border border-deep/20 text-deep text-sm hover:bg-foam cursor-pointer"
          >
            {t.form.sendAnother}
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`card-aqua ${compact ? 'p-6' : 'p-6 sm:p-8'} space-y-4`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-name" className="block text-sm font-medium text-ink mb-1.5">
            {t.form.name} *
          </label>
          <input
            id="enq-name"
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder={t.form.namePlaceholder}
            className="w-full px-4 py-3 rounded-xl border border-deep/20 bg-foam/60 text-ink placeholder:text-muted focus:border-teal focus:bg-white transition"
            required
          />
          {errors.name && <p className="text-meta font-medium text-[#C93B3B] mt-1">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="enq-phone" className="block text-sm font-medium text-ink mb-1.5">
            {t.form.phone} *
          </label>
          <input
            id="enq-phone"
            type="tel"
            inputMode="numeric"
            maxLength={13}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder={t.form.phonePlaceholder}
            className="w-full px-4 py-3 rounded-xl border border-deep/20 bg-foam/60 text-ink placeholder:text-muted focus:border-teal focus:bg-white transition"
            required
          />
          {errors.phone && <p className="text-meta font-medium text-[#C93B3B] mt-1">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-area" className="block text-sm font-medium text-ink mb-1.5">
            {t.form.area} *
          </label>
          <select
            id="enq-area"
            value={form.area}
            onChange={(e) => setForm({ ...form, area: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-deep/20 bg-foam/60 text-ink focus:border-aqua focus:bg-white transition"
          >
            {t.form.areas.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enq-service" className="block text-sm font-medium text-ink mb-1.5">
            {t.form.service} *
          </label>
          <select
            id="enq-service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-deep/20 bg-foam/60 text-ink focus:border-aqua focus:bg-white transition"
          >
            {t.form.services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enq-message" className="block text-sm font-medium text-ink mb-1.5">
          {t.form.message}
        </label>
        <textarea
          id="enq-message"
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder={t.form.messagePlaceholder}
          className="w-full px-4 py-3 rounded-xl border border-deep/20 bg-foam/60 text-ink placeholder:text-muted focus:border-teal focus:bg-white transition resize-y"
        />
      </div>

      <button
        type="submit"
        className="w-full py-3.5 px-6 rounded-full bg-whatsapp text-white font-semibold text-base shadow-lg hover:brightness-95 transition flex items-center justify-center gap-2 cursor-pointer"
      >
        <Send className="w-4 h-4" />
        <span>{t.form.submit}</span>
      </button>
    </form>
  )
}
