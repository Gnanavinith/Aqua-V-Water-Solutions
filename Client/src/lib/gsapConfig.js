import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

let registered = false

/**
 * Registers GSAP ScrollTrigger and SplitText once on client load.
 */
export function ensureGsapPlugins() {
  if (!registered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger, SplitText)
    registered = true
  }
  return { gsap, ScrollTrigger, SplitText }
}
