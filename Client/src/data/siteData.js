export const BUSINESS = {
  name: 'Aqua V Water Solutions',
  shortName: 'Aqua V',
  tagline: 'Pure Shield Technology',
  owner: 'Ram',
  category: 'RO Water Purifier Sales & Service',
  address: 'Madhukarai, Coimbatore – 641008, Tamil Nadu',
  serviceAreas: ['Coimbatore', 'Madhukarai', 'Pollachi'],
  hours: '8:00 AM – 8:00 PM',
  hoursFull: '8:00 AM – 8:00 PM (All Days)',
  phoneDisplay: '+91 90433 62688',
  phoneHref: 'tel:+919043362688',
  whatsappDisplay: '+91 80729 53556',
  whatsappNumber: '918072953556',
  email: 'aquavwatercare@gmail.com',
  mapsUrl: 'https://maps.app.goo.gl/tHnZNzzwuo6sxDjYA?g_st=aw',
  // Google Maps embed centered on Madhukarai, Coimbatore 641008
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Madhukarai,+Coimbatore,+Tamil+Nadu+641008&output=embed',
}

export const STATS = {
  customers: { end: 1000, suffix: '+', display: '1,000+' },
  years: { end: 10, suffix: '+', display: '10+' },
  response: { end: 24, suffix: 'h', display: '24h' },
  areas: { end: 3, suffix: '', display: '3' },
}

export const SUPPORTED_BRANDS = [
  { name: 'Aquaguard', note: 'RO + UV + Copper' },
  { name: 'Kent', note: 'Mineral RO & Grand' },
  { name: 'Pureit', note: 'Eco & Copper RO' },
  { name: 'Livpure', note: 'Smart & Alkaline' },
  { name: 'AO Smith', note: 'Under-Sink & Wall' },
  { name: 'Eureka Forbes', note: 'Domestic & UV' },
  { name: 'Blue Star', note: 'Immuno & Commercial' },
  { name: 'LG', note: 'Stainless Tank RO' },
  { name: 'Havells', note: 'Max Alkaline RO' },
  { name: 'Faber', note: 'Under-Counter RO' },
  { name: 'Aquafresh', note: 'Borewell High-TDS' },
  { name: 'All RO Plants', note: '25–1000+ LPH' },
]

export function buildWhatsAppUrl({
  name = '',
  area = 'Coimbatore',
  service = 'RO service',
  phone = '',
  message = '',
} = {}) {
  const text = name
    ? `Hello Aqua V Water Solutions, I'm ${name} from ${area}. I need: ${service}. Phone: ${phone}. ${message || ''}`.trim()
    : `Hello Aqua V Water Solutions, I need assistance with ${service}. Please share details.`
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(text)}`
}

export const PURIFICATION_STAGES = [
  {
    step: '01',
    title: 'Sediment Filter',
    subtitle: '5-Micron Dust & Sand Block',
    detail:
      'Captures mud, rust, silt, and suspended borewell particles common in Coimbatore and Madhukarai water lines.',
    badge: 'Pre-Filtration',
  },
  {
    step: '02',
    title: 'Activated Carbon',
    subtitle: 'Chlorine & Odor Removal',
    detail:
      'Coconut-shell carbon adsorbs chlorine, organic impurities, pesticides, and unpleasant taste or smell.',
    badge: 'Chemical Shield',
  },
  {
    step: '03',
    title: 'RO Membrane',
    subtitle: '0.0001-Micron TDS Precision',
    detail:
      'Reduces high borewell TDS (800+ ppm down to balanced 70–100 ppm), heavy metals, fluoride, and dissolved salts.',
    badge: 'Core Purification',
  },
  {
    step: '04',
    title: 'UV Sterilization',
    subtitle: '99.99% Microbial Protection',
    detail:
      'UV-C chamber deactivates bacteria, viruses, and waterborne pathogens without altering natural taste.',
    badge: 'Bio Safety',
  },
  {
    step: '05',
    title: 'UF Hollow Fiber',
    subtitle: 'Ultra-Fine Clarity Guard',
    detail:
      'Physical ultrafiltration barrier removes micro-cysts and fine colloids for crystal-clear clarity.',
    badge: 'Micro Barrier',
  },
  {
    step: '06',
    title: 'Alkaline & Mineral',
    subtitle: 'Balanced pH 7.5–8.5 Enrichment',
    detail:
      'Restores essential calcium, magnesium, and crisp alkaline balance so every glass tastes naturally refreshing.',
    badge: 'Pure Shield',
  },
]

export const FALLBACK_SERVICES = [
  {
    _id: 'svc-1',
    slug: 'ro-purifier-sale',
    title: 'RO + UV + UF + Alkaline Water Purifiers',
    category: 'Domestic RO Purifier Sales',
    badge: 'Best Seller',
    description:
      'Wall-mounted and under-sink water purifiers for home and borewell water in Coimbatore, featuring Pure Shield 7-stage purification, TDS controller, and mineral cartridge RO enrichment.',
    features: ['10L–15L Food-Grade Tank', 'TDS Controller + Copper Boost', 'pH Balanced Drinking Water'],
    image: '/images/ro-purifier',
    icon: 'Droplets',
    whatsappService: 'New RO purchase',
  },
  {
    _id: 'svc-2',
    slug: 'ro-plant-service',
    title: 'Doorstep RO Service & AMC in Coimbatore',
    category: 'All Brand RO Service',
    badge: 'Same-Day Service',
    description:
      'Same-day RO repair, RO annual maintenance contract (RO AMC Coimbatore), pressure pump repair, and free water TDS testing by experienced RO technicians from 8 AM to 8 PM.',
    features: ['Free Water TDS Test', 'All Brand RO Service', 'Transparent Service Charges'],
    image: '/images/ro-service',
    icon: 'Wrench',
    whatsappService: 'RO service',
  },
  {
    _id: 'svc-3',
    slug: 'uv-uf-alkaline-upgrade',
    title: 'UV, UF & Alkaline Mineral Upgrades',
    category: 'Pure Shield Upgrades',
    badge: 'pH Balanced',
    description:
      'Upgrade your existing purifier with genuine UV water purifier lamps, UF hollow-fiber membranes, and alkaline mineral cartridges for safe drinking water.',
    features: ['pH 7.5–8.5 Alkaline Balance', 'Sediment & Carbon Filter Kit', 'Zero Chemical Additives'],
    image: '/images/ro-purifier',
    icon: 'ShieldCheck',
    whatsappService: 'New RO purchase',
  },
  {
    _id: 'svc-4',
    slug: 'water-softener',
    title: 'Water Softener for Hard Water',
    category: 'Domestic & Industrial Softener',
    badge: 'Hard Water Solution',
    description:
      'Whole-house water softener in Coimbatore and Pollachi that removes calcium and magnesium hardness to protect bathroom fittings, geysers, tiles, hair, and skin.',
    features: ['Domestic & Industrial Units', 'Auto / Manual Regeneration', 'Water Softener Service'],
    image: '/images/ro-plant-softener',
    icon: 'Sparkles',
    whatsappService: 'Water softener',
  },
  {
    _id: 'svc-5',
    slug: 'ro-installation',
    title: 'Commercial RO Plant & New RO Installation',
    category: '25 LPH to 1000+ LPH Plants',
    badge: 'Commercial & Home',
    description:
      'New RO installation and commercial RO plant Coimbatore setup for apartments, hotels, restaurants, offices, schools, hospitals, and factories across Madhukarai & Pollachi.',
    features: ['25 LPH – 1000 LPH Plants', 'Water Treatment Plant Setup', '90-Day Installation Care'],
    image: '/images/ro-plant-softener',
    icon: 'Settings2',
    whatsappService: 'RO service',
  },
  {
    _id: 'svc-6',
    slug: 'filter-membrane-replacement',
    title: 'RO Filter & Membrane Replacement',
    category: 'Genuine RO Spares',
    badge: 'High-TDS Membranes',
    description:
      'Quick doorstep RO filter replacement and high-recovery RO membrane replacement for high-TDS borewell water purification with verified before-and-after TDS readings.',
    features: ['Sediment & Carbon Cartridges', 'High-TDS RO Membranes', 'Clear Filter Change Cost'],
    image: '/images/ro-service',
    icon: 'Filter',
    whatsappService: 'AMC',
  },
]

export const FALLBACK_TESTIMONIALS = [
  {
    _id: 'test-1',
    name: 'Karthikeyan S.',
    area: 'Madhukarai, Coimbatore',
    service: 'RO + Alkaline Purifier & AMC',
    rating: 5,
    quote:
      'Our borewell TDS was over 850 ppm. Ram inspected the water the same afternoon, recommended an alkaline RO unit, and brought TDS cleanly down to 78 ppm. Very honest service.',
  },
  {
    _id: 'test-2',
    name: 'Priya Dharshini M.',
    area: 'Sundarapuram, Coimbatore',
    service: 'Whole-House Water Softener',
    rating: 5,
    quote:
      'Hard water stains on taps and hair fall reduced within weeks of installing Aqua V water softener. Clean plumbing work and timely follow-up.',
  },
  {
    _id: 'test-3',
    name: 'Senthil Kumar R.',
    area: 'Pollachi',
    service: '250 LPH Commercial RO Plant',
    rating: 5,
    quote:
      'We rely on Aqua V Water Solutions for our workplace RO plant maintenance in Pollachi. Zero downtime and they respond immediately even on Sundays.',
  },
  {
    _id: 'test-4',
    name: 'Meenakshi V.',
    area: 'Kuniyamuthur, Coimbatore',
    service: 'RO Membrane & Filter Replacement',
    rating: 5,
    quote:
      'Technician arrived on time, showed us the digital TDS reading before and after replacing the membrane, and charged fairly without pushing unnecessary parts.',
  },
]

export const FALLBACK_FAQS = [
  {
    _id: 'faq-1',
    question: 'Why do I need an RO purifier for Coimbatore & Madhukarai borewell water?',
    answer:
      'Borewell water in Madhukarai, Coimbatore, and parts of Pollachi often ranges between 500 and 1,400+ ppm TDS with high calcium/magnesium hardness. An RO + UV + UF + Alkaline system safely lowers excess dissolved salts to an ideal 60–110 ppm while keeping essential minerals balanced.',
  },
  {
    _id: 'faq-2',
    question: 'How often should RO filters and membranes be serviced?',
    answer:
      'Pre-sediment and carbon filters should be replaced every 6 months (or 3–4 months for very muddy/hard borewell water). The RO membrane and UV lamp typically last 12–18 months depending on daily usage and inlet TDS.',
  },
  {
    _id: 'faq-3',
    question: 'What is the ideal TDS level for drinking water?',
    answer:
      'According to drinking water standards, 50–150 ppm TDS with a pH between 7.2 and 8.5 offers crisp taste and healthy mineral retention. Every Aqua V installation includes a live TDS meter calibration check.',
  },
  {
    _id: 'faq-4',
    question: 'What is covered under your Annual Maintenance Contract (AMC)?',
    answer:
      'Our AMC covers scheduled preventive service visits, sediment & carbon cartridge replacements, membrane health checks, digital TDS & pressure testing, and priority same-day breakdown visits between 8:00 AM and 8:00 PM across Coimbatore, Madhukarai, and Pollachi.',
  },
  {
    _id: 'faq-5',
    question: 'What is the difference between an RO purifier and a Water Softener?',
    answer:
      'An RO purifier produces safe drinking and cooking water at your kitchen sink by removing TDS, chemicals, and microbes. A Water Softener treats the entire home’s bathing and washing water by exchanging hardness ions (calcium & magnesium) to prevent scale buildup on tiles, taps, and appliances.',
  },
  {
    _id: 'faq-6',
    question: 'What are the RO service charges, filter change cost, and installation charges in Coimbatore?',
    answer:
      'We provide a free digital water TDS check and transparent upfront quote before starting work. Standard doorstep RO service, sediment/carbon filter change cost, membrane replacement, and new RO installation charges depend on your purifier model and inlet TDS—call +91 90433 62688 or WhatsApp +91 80729 53556 between 8:00 AM and 8:00 PM for an instant estimate.',
  },
  {
    _id: 'faq-7',
    question: 'Do you service all RO brands and commercial 25 LPH+ RO plants?',
    answer:
      'Yes. Our RO technicians service all major domestic RO brands as well as 25 LPH to 1000+ LPH commercial RO plants for apartments, hotels, restaurants, offices, schools, hospitals, and factories across Coimbatore, Madhukarai, Pollachi, Podanur, and Eachanari.',
  },
]

export const FALLBACK_GALLERY = [
  {
    _id: 'gal-1',
    title: 'Pure Shield RO + UV + Alkaline Wall Unit',
    category: 'Domestic RO',
    location: 'Madhukarai, Coimbatore',
    image: '/images/ro-purifier',
    objectPosition: 'center center',
    caption: 'Sleek kitchen installation with balanced mineral enrichment and 12L storage.',
  },
  {
    _id: 'gal-2',
    title: 'Commercial SS RO Plant & Softener',
    category: 'RO Plant & Softener',
    location: 'Pollachi Road, Coimbatore',
    image: '/images/ro-plant-softener',
    objectPosition: 'left center',
    caption: 'Stainless steel skid RO plant paired with whole-house softener vessels.',
  },
  {
    _id: 'gal-3',
    title: 'Live Digital TDS Testing & Filter Care',
    category: 'Service & AMC',
    location: 'Kuniyamuthur, Coimbatore',
    image: '/images/ro-service',
    objectPosition: 'center top',
    caption: 'Before-and-after TDS verification during scheduled filter replacement.',
  },
  {
    _id: 'gal-4',
    title: 'Crystal-Clear Pure Shield Water',
    category: 'Domestic RO',
    location: 'Pollachi',
    image: '/images/hero-water',
    objectPosition: 'right center',
    caption: 'Crisp 75 ppm TDS alkaline drinking water straight from the tap.',
  },
  {
    _id: 'gal-5',
    title: 'Whole-House Water Softener Setup',
    category: 'Hard Water Care',
    location: 'Podanur, Coimbatore',
    image: '/images/ro-plant-softener',
    objectPosition: 'right bottom',
    caption: 'Resin softener vessel assembly protecting tiles, taps, and bathroom fittings.',
  },
  {
    _id: 'gal-6',
    title: 'Kitchen Countertop TDS Calibration',
    category: 'Annual Maintenance',
    location: 'Eachanari, Coimbatore',
    image: '/images/ro-purifier',
    objectPosition: 'left bottom',
    caption: 'Scheduled sediment, carbon, and alkaline cartridge service for borewell homes.',
  },
]
