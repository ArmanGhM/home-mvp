import type { Variants } from 'framer-motion'

/**
 * The whole motion vocabulary of the site. Every animation is one of these,
 * so the page moves with one voice. (`import type`: no Framer code in the main bundle.)
 */
export type RevealKind = 'fadeUp' | 'fadeIn' | 'scaleIn' | 'slideIn'

/** GSAP "from" states, used by scroll reveals. `dir` is 1 (LTR) or -1 (RTL) so slides enter from the inline end. */
export function gsapFrom(kind: RevealKind, dir: 1 | -1): Record<string, number> {
  switch (kind) {
    case 'fadeUp':
      return { opacity: 0, y: 28 }
    case 'fadeIn':
      return { opacity: 0 }
    case 'scaleIn':
      return { opacity: 0, scale: 0.94 }
    case 'slideIn':
      return { opacity: 0, x: 40 * dir }
  }
}

/** Framer Motion variants for component-level transitions. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
}
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
}
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } },
}
export const slideIn: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
}
export const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
}
