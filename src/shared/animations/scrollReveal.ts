import { loadGsap, type GsapApi } from './gsap'
import { gsapFrom, type RevealKind } from './presets'

type Cleanup = () => void
interface Job {
  arm: (api: GsapApi) => Cleanup | void
  cleanup?: Cleanup
}

let api: GsapApi | null = null
let loading: Promise<void> | null = null
const jobs = new Set<Job>()

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function run(job: Job) {
  if (api && !job.cleanup) job.cleanup = job.arm(api) ?? (() => {})
}

/** Loads GSAP once and arms everything that registered while it was loading. */
export function startScrollAnimations(): Promise<void> {
  loading ??= loadGsap().then((loaded) => {
    api = loaded
    jobs.forEach(run)
  })
  return loading
}

/**
 * Starts GSAP on the first real interaction (scroll, touch, key, click) or after a
 * long idle, whichever comes first. Until then every element is simply visible,
 * so a slow or failed load can never hide content.
 */
export function scheduleScrollAnimations(): Cleanup {
  const events = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'] as const
  const start = () => {
    stop()
    void startScrollAnimations()
  }
  const timer = window.setTimeout(start, 8000)
  const stop = () => {
    window.clearTimeout(timer)
    events.forEach((name) => window.removeEventListener(name, start))
  }
  events.forEach((name) => window.addEventListener(name, start, { passive: true, once: true }))
  return stop
}

function register(arm: Job['arm']): Cleanup {
  const job: Job = { arm }
  jobs.add(job)
  run(job)
  return () => {
    jobs.delete(job)
    job.cleanup?.()
  }
}

/** Fade/slide/scale an element in once, the first time it scrolls into view. */
export function registerReveal(el: HTMLElement, { kind = 'fadeUp', delay = 0 }: { kind?: RevealKind; delay?: number } = {}): Cleanup {
  return register(({ gsap, ScrollTrigger }) => {
    if (prefersReducedMotion()) return
    // Already on screen when GSAP arrived: leave it visible, never flash it away and back.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return
    const dir = document.documentElement.dir === 'rtl' ? -1 : 1
    const ctx = gsap.context(() => {
      gsap.set(el, gsapFrom(kind, dir))
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: () =>
          gsap.to(el, {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay: delay / 1000,
            ease: 'power3.out',
            clearProps: 'opacity,transform',
          }),
      })
    }, el)
    return () => ctx.revert()
  })
}

interface ParallaxOptions {
  /** Travel in px each way (the element moves from -distance to +distance). */
  distance?: number
  trigger?: Element
  start?: string
  end?: string
}

/** Scroll-scrubbed parallax. Desktop, fine pointer and no reduced motion only; transform only. */
export function registerParallax(el: HTMLElement, { distance = 40, trigger = el, start = 'top bottom', end = 'bottom top' }: ParallaxOptions = {}): Cleanup {
  return register(({ gsap }) => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(el, { y: -distance }, { y: distance, ease: 'none', scrollTrigger: { trigger, start, end, scrub: true } })
    })
    return () => mm.revert()
  })
}

/** Recompute trigger positions after layout changes (language/direction switch, late content). */
export function refreshScrollAnimations(): void {
  api?.ScrollTrigger.refresh()
}
