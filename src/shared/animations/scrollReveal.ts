import { loadGsap, type GsapApi } from "./gsap";
import { gsapFrom, type RevealKind } from "./presets";

type Cleanup = () => void;

interface Job {
  arm: (api: GsapApi) => Cleanup | void;
  cleanup?: Cleanup;
}

let api: GsapApi | null = null;
let loading: Promise<void> | null = null;

const jobs = new Set<Job>();

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function run(job: Job) {
  if (api && !job.cleanup) {
    job.cleanup = job.arm(api) ?? (() => {});
  }
}

/**
 * Loads GSAP once and arms all registered animations.
 */
export function startScrollAnimations(): Promise<void> {
  loading ??= loadGsap().then((loaded) => {
    api = loaded;
    jobs.forEach(run);
  });

  return loading;
}

/**
 * Starts GSAP on the first real user interaction
 * or after 8 seconds of inactivity.
 */
export function scheduleScrollAnimations(): Cleanup {
  const events = [
    "pointerdown",
    "keydown",
    "wheel",
    "touchstart",
    "scroll",
  ] as const;

  const start = () => {
    stop();
    void startScrollAnimations();
  };

  const timer = window.setTimeout(start, 8000);

  const stop = () => {
    window.clearTimeout(timer);

    events.forEach((name) => {
      window.removeEventListener(name, start);
    });
  };

  events.forEach((name) => {
    window.addEventListener(name, start, {
      passive: true,
      once: true,
    });
  });

  return stop;
}

/**
 * Registers an animation job.
 */
function register(arm: Job["arm"]): Cleanup {
  const job: Job = { arm };

  jobs.add(job);
  run(job);

  return () => {
    jobs.delete(job);
    job.cleanup?.();
  };
}

export function registerReveal(
  el: HTMLElement,
  {
    kind = "fadeUp",
    delay = 0,
  }: {
    kind?: RevealKind;
    delay?: number;
  } = {},
): Cleanup {
  return register(({ gsap, ScrollTrigger }) => {
    if (prefersReducedMotion()) return;

    // Keep already visible elements visible.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
      return;
    }

    const dir = document.documentElement.dir === "rtl" ? -1 : 1;

    const ctx = gsap.context(() => {
      gsap.set(el, gsapFrom(kind, dir));

      const isClipReveal = kind === "clipReveal";

      ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,

        onEnter: () => {
          gsap.to(el, {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,

            ...(isClipReveal && {
              clipPath: "inset(0% 0% 0% 0%)",
            }),

            duration: 0.8,
            delay: delay / 1000,
            ease: "power3.out",

            clearProps: isClipReveal
              ? "opacity,transform,clipPath"
              : "opacity,transform",
          });
        },
      });
    }, el);

    return () => ctx.revert();
  });
}

interface ParallaxOptions {
  /** Travel distance in pixels. */
  distance?: number;

  /** Element that triggers the parallax animation. */
  trigger?: Element;

  start?: string;
  end?: string;
}

/**
 * Scroll-scrubbed parallax.
 * Enabled only on desktop with fine pointer
 * and when reduced motion is not requested.
 */
export function registerParallax(
  el: HTMLElement,
  {
    distance = 40,
    trigger = el,
    start = "top bottom",
    end = "bottom top",
  }: ParallaxOptions = {},
): Cleanup {
  return register(({ gsap }) => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          el,
          {
            y: -distance,
          },
          {
            y: distance,
            ease: "none",
            scrollTrigger: {
              trigger,
              start,
              end,
              scrub: true,
            },
          },
        );
      },
    );

    return () => mm.revert();
  });
}

export function refreshScrollAnimations(): void {
  api?.ScrollTrigger.refresh();
}
