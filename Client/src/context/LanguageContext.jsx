import { createContext, useContext, useEffect, useState } from 'react'
import { STATS } from '../data/siteData'

const TRANSLATIONS = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      gallery: 'Gallery',
      contact: 'Contact',
      callNow: 'Call Now',
      whatsapp: 'WhatsApp',
    },
    hero: {
      badge: 'Pure Shield Technology · Coimbatore · Madhukarai · Pollachi',
      words: ['Pure', 'Safe', 'Healthy', 'Fresh'],
      titleSuffix: 'Water for Your Home',
      subline:
        'RO + UV + UF + Alkaline Water Purifiers, Water Softeners & Same-Day RO Service in Coimbatore.',
      bookDemo: 'Book Free Demo',
      chatWhatsapp: 'Chat on WhatsApp',
      hoursLabel: 'Service Hours (All Days)',
    },
    trust: {
      customers: 'Happy Customers',
      years: 'Years Experience',
      response: 'Hour Service Response',
      areas: 'Core Service Areas',
    },
    about: {
      tag: 'Pure Shield Technology',
      heading: 'Trusted Local Water Care Led by Ram in Madhukarai',
      p1: 'Aqua V Water Solutions was built on a simple promise: every family and workplace in Coimbatore, Madhukarai, and Pollachi deserves crisp, safe, mineral-balanced drinking water without guesswork.',
      p2: 'Led by Ram with hands-on technical expertise across domestic RO + UV + UF + Alkaline purifiers, whole-house water softeners, and commercial RO plants, we test your source water first and recommend only what your home truly needs.',
    },
    sections: {
      servicesTag: 'Sales, Service & AMC',
      servicesTitle: 'RO Service in Coimbatore & Water Softeners for Hard Water',
      processTag: '6-Stage Purification',
      processTitle: 'How Pure Shield Works',
      whyTag: 'Why Aqua V',
      whyTitle: 'Honest Diagnostics, Fast Local Service',
      galleryTag: 'Installations & Units',
      galleryTitle: 'Real Homes Across Coimbatore & Pollachi',
      testimonialsTag: 'Customer Stories',
      testimonialsTitle: `Trusted by ${STATS.customers.display} Families & Businesses`,
      areasTag: 'Local Service Areas',
      areasTitle: 'RO Service in Madhukarai, Coimbatore & Pollachi',
      faqTag: 'Common Questions',
      faqTitle: 'Water Quality, TDS & AMC Answers',
      enquiryTag: 'Free Water Test & Quote',
      enquiryTitle: 'Book a Free Demo or Service Visit',
    },
    form: {
      name: 'Your Name',
      namePlaceholder: 'e.g. Karthik Kumar',
      phone: '10-Digit Mobile Number',
      phonePlaceholder: 'e.g. 9876543210',
      area: 'Service Area',
      service: 'Service Needed',
      message: 'Message / TDS or Issue Details (Optional)',
      messagePlaceholder: 'Tell us your borewell/tap issue or preferred visit time...',
      submit: 'Send & Open WhatsApp',
      submitting: 'Saving & Opening WhatsApp...',
      successTitle: 'Enquiry Saved & Ready on WhatsApp!',
      successDesc:
        'Thank you! We saved your request and opened WhatsApp to connect you directly with Ram.',
      sendAnother: 'Send Another Enquiry',
      areas: ['Coimbatore', 'Madhukarai', 'Pollachi', 'Other'],
      services: [
        'New RO purchase',
        'RO service',
        'Water softener',
        'AMC',
        'Other',
      ],
    },
  },
  ta: {
    nav: {
      home: 'முகப்பு',
      services: 'சேவைகள்',
      gallery: 'படத்தொகுப்பு',
      contact: 'தொடர்புக்கு',
      callNow: 'அழைக்கவும்',
      whatsapp: 'வாட்ஸ்அப்',
    },
    hero: {
      badge: 'Pure Shield Technology · கோயம்புத்தூர் · மதுக்கரை · பொள்ளாச்சி',
      words: ['தூய', 'நலமான', 'சுத்த', 'பாதுகாப்பான'],
      titleSuffix: 'குடிநீர் உங்கள் இல்லத்திற்கு',
      subline:
        'RO + UV + UF + Alkaline சுத்திகரிப்பாளர்கள், வாட்டர் சாஃப்டனர் மற்றும் விரைவான RO சர்வீஸ்.',
      bookDemo: 'இலவச டெமோ பதிவு செய்ய',
      chatWhatsapp: 'வாட்ஸ்அப்பில் பேச',
      hoursLabel: 'சேவை நேரம் (அனைத்து நாட்களும்)',
    },
    trust: {
      customers: 'மகிழ்ச்சியான வாடிக்கையாளர்கள்',
      years: 'ஆண்டுகள் அனுபவம்',
      response: 'மணி நேர விரைவு சேவை',
      areas: 'முக்கிய சேவை பகுதிகள்',
    },
    about: {
      tag: 'Pure Shield Technology',
      heading: 'மதுக்கரையில் ராம் தலைமையிலான நம்பகமான குடிநீர் சேவை',
      p1: 'Aqua V Water Solutions கோயம்புத்தூர், மதுக்கரை மற்றும் பொள்ளாச்சியில் உள்ள ஒவ்வொரு குடும்பத்திற்கும் சுத்தமான, கனிம சமநிலையான குடிநீரை வழங்கும் நோக்கத்துடன் செயல்படுகிறது.',
      p2: 'வீட்டு RO + UV + UF + Alkaline சுத்திகரிப்பாளர்கள், வாட்டர் சாஃப்டனர்கள் மற்றும் வணிக RO பிளாண்ட்களில் அனுபவம் வாய்ந்த ராம், முதலில் உங்கள் நீரின் TDS அளவை பரிசோதித்து சரியான தீர்வை பரிந்துரைக்கிறார்.',
    },
    sections: {
      servicesTag: 'எங்கள் சேவைகள்',
      servicesTitle: 'முழுமையான நீர் சுத்திகரிப்பு & சர்வீஸ்',
      processTag: '6-நிலை சுத்திகரிப்பு',
      processTitle: 'Pure Shield எவ்வாறு செயல்படுகிறது',
      whyTag: 'ஏன் Aqua V',
      whyTitle: 'நேர்மையான பரிசோதனை, விரைவான உள்ளூர் சேவை',
      galleryTag: 'நிறுவல்கள் & தயாரிப்புகள்',
      galleryTitle: 'கோவை & பொள்ளாச்சி இல்லங்களில் எங்கள் பணிகள்',
      testimonialsTag: 'வாடிக்கையாளர் கருத்துகள்',
      testimonialsTitle: `${STATS.customers.display} குடும்பங்களின் நம்பிக்கை`,
      areasTag: 'சேவை பகுதிகள்',
      areasTitle: 'கோயம்புத்தூர், மதுக்கரை & பொள்ளாச்சி சேவை',
      faqTag: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
      faqTitle: 'நீர் தரம், TDS & AMC விவரங்கள்',
      enquiryTag: 'இலவச நீர் பரிசோதனை',
      enquiryTitle: 'இலவச டெமோ அல்லது சர்வீஸ் பதிவு செய்யுங்கள்',
    },
    form: {
      name: 'உங்கள் பெயர்',
      namePlaceholder: 'உதா: கார்த்திக் குமார்',
      phone: '10 இலக்க கைபேசி எண்',
      phonePlaceholder: 'உதா: 9876543210',
      area: 'பகுதி',
      service: 'தேவையான சேவை',
      message: 'கூடுதல் விவரம் (விருப்பம்)',
      messagePlaceholder: 'உங்கள் நீர் பிரச்சனை அல்லது வசதியான நேரத்தை குறிப்பிடவும்...',
      submit: 'அனுப்பி வாட்ஸ்அப்பில் தொடரவும்',
      submitting: 'சேமித்து வாட்ஸ்அப்பை திறக்கிறது...',
      successTitle: 'விவரம் சேமிக்கப்பட்டது & வாட்ஸ்அப் தயார்!',
      successDesc:
        'நன்றி! உங்கள் விண்ணப்பம் பதிவு செய்யப்பட்டு வாட்ஸ்அப் மூலம் ராமுடன் இணைக்கப்பட்டது.',
      sendAnother: 'மற்றொரு விண்ணப்பம் அனுப்ப',
      areas: ['Coimbatore', 'Madhukarai', 'Pollachi', 'Other'],
      services: [
        'New RO purchase',
        'RO service',
        'Water softener',
        'AMC',
        'Other',
      ],
    },
  },
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')
  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ta' : 'en'))
  const t = TRANSLATIONS[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    if (lang === 'ta' && !document.getElementById('tamil-fonts')) {
      const link = document.createElement('link')
      link.id = 'tamil-fonts'
      link.rel = 'stylesheet'
      link.href =
        'https://fonts.googleapis.com/css2?family=Noto+Sans+Tamil:wght@400;600;700&family=Noto+Serif+Tamil:wght@400&display=swap'
      document.head.appendChild(link)
    }
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
