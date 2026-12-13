import type { Variants } from 'motion/react'

type MotionTransition = Record<string, unknown>

export type RevealKind = 'fadeUp' | 'fadeIn' | 'scaleIn' | 'slideIn' | 'clipReveal' | 'prismRise'
export type PerfTier = 'lite' | 'balanced' | 'high'
export type Direction = 'ltr' | 'rtl'

/**
 * PRISM4 Motion Language Tokens
 * Unified exponential deceleration + disciplined spring curves across all routes.
 */
export const PRISM_EASE = [0.16, 1, 0.3, 1] as const
export const PRISM_EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const

export const PRISM_DURATION = {
  micro: 0.14,
  fast: 0.2,
  base: 0.3,
  editorial: 0.38,
  slow: 0.48,
} as const

export const PRISM_SPRING: MotionTransition = {
  type: 'spring',
  stiffness: 390,
  damping: 32,
  mass: 0.85,
}

export const PRISM_SNAPPY_SPRING: MotionTransition = {
  type: 'spring',
  stiffness: 480,
  damping: 34,
  mass: 0.72,
}

export const PRISM_GENTLE_SPRING: MotionTransition = {
  type: 'spring',
  stiffness: 280,
  damping: 28,
  mass: 0.95,
}

export const PRISM_VIEWPORT = {
  once: true,
  amount: 0.14,
} as const

export interface MotionCapabilities {
  allowAmbient: boolean
  allowParallax: boolean
  allowHoverLift: boolean
  durationScale: number
}

/**
 * Computes conservative motion capability flags for a given performance tier and
 * user reduced-motion preference.
 */
export function getMotionCapabilities(
  tier: PerfTier,
  reducedMotion: boolean,
): MotionCapabilities {
  if (reducedMotion || tier === 'lite') {
    return {
      allowAmbient: false,
      allowParallax: false,
      allowHoverLift: false,
      durationScale: 0,
    }
  }

  if (tier === 'balanced') {
    return {
      allowAmbient: false,
      allowParallax: false,
      allowHoverLift: true,
      durationScale: 0.85,
    }
  }

  return {
    allowAmbient: true,
    allowParallax: true,
    allowHoverLift: true,
    durationScale: 1,
  }
}

/**
 * Direction-aware horizontal offset respecting RTL reading order.
 */
export function getDirectionalOffset(direction: Direction, distance = 18): number {
  const safeDistance = Number.isFinite(distance) ? distance : 0
  return direction === 'rtl' ? -safeDistance : safeDistance
}

/**
 * Computes incremental animation delay ONLY for newly appended items in a Load More batch
 * so previously visible cards never re-animate or shift.
 */
export function computeNewBatchDelay(
  index: number,
  prevLimit: number,
  stepSec = 0.045,
  maxDelaySec = 0.24,
): number {
  if (index < prevLimit || !Number.isFinite(index) || !Number.isFinite(prevLimit)) {
    return 0
  }
  const batchIndex = index - prevLimit
  return Math.min(batchIndex * stepSec, maxDelaySec)
}

export function gsapFrom(kind: RevealKind, dir: 1 | -1 = 1) {
  switch (kind) {
    case 'fadeIn':
      return {
        opacity: 0,
      }

    case 'scaleIn':
      return {
        opacity: 0,
        scale: 0.95,
        y: 12,
      }

    case 'slideIn':
      return {
        opacity: 0,
        x: 28 * dir,
      }

    case 'clipReveal':
      return {
        opacity: 0,
        y: 18,
      }

    case 'prismRise':
      return {
        opacity: 0,
        y: 22,
        scale: 0.975,
      }

    case 'fadeUp':
    default:
      return {
        opacity: 0,
        y: 18,
      }
  }
}

export function buildRevealVariants(kind: RevealKind, dir: 1 | -1 = 1, delaySec = 0): Variants {
  const safeDelay = Math.max(0, Number.isFinite(delaySec) ? delaySec : 0)
  const duration = kind === 'clipReveal' || kind === 'prismRise' ? 0.5 : 0.42

  const transition: MotionTransition = {
    duration,
    delay: safeDelay,
    ease: PRISM_EASE,
  }

  switch (kind) {
    case 'fadeIn':
      return {
        hidden: {
          opacity: 0,
        },
        visible: {
          opacity: 1,
          transition: {
            duration: 0.3,
            delay: safeDelay,
            ease: PRISM_EASE,
          },
        },
      }

    case 'scaleIn':
      return {
        hidden: {
          opacity: 0,
          scale: 0.95,
          y: 12,
        },
        visible: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition,
        },
      }

    case 'slideIn':
      return {
        hidden: {
          opacity: 0,
          x: 28 * dir,
        },
        visible: {
          opacity: 1,
          x: 0,
          transition,
        },
      }

    case 'clipReveal':
      return {
        hidden: {
          opacity: 0,
          y: 18,
          scale: 0.985,
        },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition,
        },
      }

    case 'prismRise':
      return {
        hidden: {
          opacity: 0,
          y: 22,
          scale: 0.975,
        },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition,
        },
      }

    case 'fadeUp':
    default:
      return {
        hidden: {
          opacity: 0,
          y: 18,
        },
        visible: {
          opacity: 1,
          y: 0,
          transition,
        },
      }
  }
}

export const TOUCH_TAP = {
  scale: 0.975,
} as const

export const TOUCH_CARD_TAP = {
  scale: 0.988,
} as const

export const BUTTON_TAP = {
  scale: 0.97,
} as const

export const hoverLift = {
  y: -2,
  transition: { duration: PRISM_DURATION.fast, ease: PRISM_EASE },
} as const

export const buttonPress = {
  scale: 0.975,
  transition: { duration: 0.1, ease: PRISM_EASE },
} as const

export const CARD_HOVER_SPRING: MotionTransition = {
  duration: 0.22,
  ease: PRISM_EASE,
}

export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.34,
      ease: PRISM_EASE,
    },
  },
}

export const fadeIn: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.26,
      ease: PRISM_EASE,
    },
  },
}

export const softScale: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.28,
      ease: PRISM_EASE,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    transition: {
      duration: 0.16,
      ease: PRISM_EASE,
    },
  },
}

export const scaleIn: Variants = softScale

export const imageReveal: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.32,
      ease: PRISM_EASE,
    },
  },
}

export const sectionReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.38,
      ease: PRISM_EASE,
    },
  },
}

export const slideIn: Variants = {
  hidden: {
    opacity: 0,
    x: 22,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.34,
      ease: PRISM_EASE,
    },
  },
}

export const stagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.03,
    },
  },
}

export const staggerCard: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.36,
      ease: PRISM_EASE,
    },
  },
}

export const dropdownMenu: Variants = {
  hidden: {
    opacity: 0,
    y: -6,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.18,
      ease: PRISM_EASE,
    },
  },
  exit: {
    opacity: 0,
    y: -4,
    scale: 0.985,
    transition: {
      duration: 0.13,
      ease: PRISM_EASE,
    },
  },
}

export const modalSheet: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.24,
      ease: PRISM_EASE,
    },
  },
  exit: {
    opacity: 0,
    y: 20,
    transition: {
      duration: 0.16,
      ease: PRISM_EASE,
    },
  },
}

export const toastStatus: Variants = {
  hidden: {
    opacity: 0,
    y: 8,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.24,
      ease: PRISM_EASE,
    },
  },
  exit: {
    opacity: 0,
    y: -6,
    scale: 0.98,
    transition: {
      duration: 0.16,
      ease: PRISM_EASE,
    },
  },
}
