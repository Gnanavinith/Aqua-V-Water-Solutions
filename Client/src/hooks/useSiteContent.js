import {
  FALLBACK_FAQS,
  FALLBACK_GALLERY,
  FALLBACK_SERVICES,
  FALLBACK_TESTIMONIALS,
} from '../data/siteData'

/**
 * Returns local static services, testimonials, FAQs, and gallery items.
 */
export function useSiteContent() {
  return {
    services: FALLBACK_SERVICES,
    testimonials: FALLBACK_TESTIMONIALS,
    faqs: FALLBACK_FAQS,
    gallery: FALLBACK_GALLERY,
  }
}
