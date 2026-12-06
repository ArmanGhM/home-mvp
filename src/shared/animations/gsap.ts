import type { gsap as Gsap } from 'gsap'
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger'

export interface GsapApi {
  gsap: typeof Gsap
  ScrollTrigger: typeof ScrollTriggerType
}

let cached: Promise<GsapApi> | null = null

/**
 * GSAP + ScrollTrigger live in their own chunk and are only fetched after the
 * first user interaction (or a long idle), so they never compete with the hero.
 */
export function loadGsap(): Promise<GsapApi> {
  cached ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([core, st]) => {
    core.gsap.registerPlugin(st.ScrollTrigger)
    return { gsap: core.gsap, ScrollTrigger: st.ScrollTrigger }
  })
  return cached
}
