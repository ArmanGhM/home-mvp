import { memo } from 'react';
import { GlassPrism } from '@/shared/components/brand/GlassPrism';

export type SectionBackdropVariant =
  'about' | 'team' | 'projects' | 'insights' | 'contact' | 'footer';

export const SectionBackdrop = memo(function SectionBackdrop({
  variant,
}: {
  variant: SectionBackdropVariant;
}) {
  switch (variant) {
    case 'about':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none"
        >
          {}
          <div className="absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(ellipse_62%_55%_at_42%_0%,rgb(255_128_0/0.14),transparent)] opacity-70 dark:opacity-100" />
          <div className="absolute end-[8%] -bottom-24 size-[34rem] rounded-full bg-[radial-gradient(closest-side,var(--prism-cool),transparent)] opacity-60 max-md:hidden dark:opacity-90" />
          {}
          <svg
            viewBox="0 0 1200 700"
            preserveAspectRatio="none"
            fill="none"
            className="absolute inset-0 hidden size-full opacity-55 md:block"
          >
            <defs>
              <linearGradient id="ab-beam" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff7200" stopOpacity="0" />
                <stop offset="0.45" stopColor="#ffb000" stopOpacity="0.34" />
                <stop offset="0.75" stopColor="#7a8bff" stopOpacity="0.2" />
                <stop offset="1" stopColor="#ff5a00" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line
              x1="-80"
              y1="540"
              x2="720"
              y2="-60"
              stroke="url(#ab-beam)"
              strokeWidth="1"
            />
            <line
              x1="180"
              y1="740"
              x2="980"
              y2="40"
              stroke="url(#ab-beam)"
              strokeWidth="0.75"
            />
            <line
              x1="420"
              y1="740"
              x2="1220"
              y2="120"
              stroke="url(#ab-beam)"
              strokeWidth="0.6"
            />
          </svg>
          <GlassPrism className="absolute -start-40 -bottom-24 w-[34rem] opacity-25 max-lg:hidden" />
          <span className="prism-seam absolute inset-x-[15%] bottom-0 h-px opacity-45" />
        </div>
      );

    case 'team':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none"
        >
          {}
          <div className="absolute start-[6%] -top-36 size-[38rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_90_0/0.15),transparent)] opacity-75 dark:opacity-100" />
          <div className="absolute end-[4%] -bottom-36 size-[36rem] rounded-full bg-[radial-gradient(closest-side,var(--prism-cool),transparent)] opacity-65 max-md:hidden dark:opacity-95" />
          <div className="absolute end-[22%] top-1/2 size-[28rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_176_0/0.11),transparent)] opacity-65 max-md:hidden dark:opacity-95" />
          {}
          <svg
            viewBox="0 0 1200 720"
            fill="none"
            className="absolute inset-0 hidden size-full opacity-45 md:block"
          >
            <circle
              cx="960"
              cy="230"
              r="240"
              className="stroke-line-strong"
              strokeDasharray="4 8"
            />
            <circle cx="960" cy="230" r="365" className="stroke-line" />
            <circle cx="210" cy="560" r="195" className="stroke-accent/22" />
            <circle
              cx="210"
              cy="560"
              r="275"
              className="stroke-indigo-400/18"
              strokeDasharray="2 10"
            />
          </svg>
          <span className="prism-seam absolute inset-x-[15%] bottom-0 h-px opacity-40" />
        </div>
      );

    case 'projects':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none"
        >
          {}
          <div className="bg-dots absolute inset-0 opacity-80 max-md:hidden" />
          <div
            className="absolute inset-0 opacity-80 dark:opacity-100"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 58% 48% at 42% 45%, rgb(255 90 0 / 0.14), transparent), conic-gradient(from 205deg at 78% 18%, rgb(255 176 0 / 0.14), rgb(255 90 0 / 0.06) 22%, rgb(107 124 255 / 0.09) 42%, transparent 60%)',
            }}
          />
          <svg
            viewBox="0 0 1200 720"
            preserveAspectRatio="none"
            fill="none"
            className="absolute inset-0 hidden size-full opacity-35 lg:block"
          >
            <path
              d="M0 140H1200M0 580H1200"
              className="stroke-line"
              strokeDasharray="4 10"
            />
            <path d="M980 40 1160 360H800Z" className="stroke-accent/20" />
          </svg>
          <div className="bg-grain absolute inset-0 opacity-[0.03] max-md:hidden dark:opacity-[0.06]" />
          <span className="prism-seam absolute inset-x-[15%] bottom-0 h-px opacity-45" />
        </div>
      );

    case 'insights':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none"
        >
          {}
          <div className="absolute end-0 top-[10%] h-[36rem] w-[44rem] max-w-full bg-[radial-gradient(closest-side,rgb(255_140_0/0.13),transparent)] opacity-70 dark:opacity-100" />
          <div className="absolute start-[6%] -bottom-24 size-[32rem] rounded-full bg-[radial-gradient(closest-side,var(--prism-cool),transparent)] opacity-60 max-md:hidden dark:opacity-90" />
          <div className="max-w-page border-line/55 mx-auto hidden h-full border-x lg:block" />
          <span className="prism-seam absolute inset-x-[15%] bottom-0 h-px opacity-40" />
        </div>
      );

    case 'contact':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none"
        >
          <div className="bg-grid absolute inset-0 opacity-65 max-md:hidden" />
          <div className="absolute start-[8%] -top-24 size-[32rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_176_0/0.18),transparent)] opacity-80 max-md:hidden" />
          <div className="absolute end-[12%] top-[18%] size-[30rem] rounded-full bg-[radial-gradient(closest-side,var(--prism-cool),transparent)] opacity-60 max-md:hidden dark:opacity-90" />
          <div className="absolute start-1/2 -bottom-44 h-[38rem] w-[62rem] max-w-none -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] max-md:w-[28rem] rtl:translate-x-1/2" />
          <GlassPrism className="absolute -end-20 -top-12 w-[34rem] opacity-55 max-md:hidden" />
          <div className="to-canvas-alt/80 absolute inset-x-0 bottom-0 h-28 bg-linear-to-b from-transparent" />
        </div>
      );

    case 'footer':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none"
        >
          {}
          <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_66%_100%_at_50%_0%,var(--glow),transparent)] opacity-50" />
          <div className="absolute end-[10%] -bottom-28 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_154_0/0.14),transparent)] max-md:hidden" />
          <div className="absolute start-[12%] -bottom-24 size-[30rem] rounded-full bg-[radial-gradient(closest-side,var(--prism-cool),transparent)] opacity-55 max-md:hidden dark:opacity-85" />
          <div className="bg-dots absolute inset-0 opacity-35 max-md:hidden" />
          <span className="prism-seam absolute inset-x-0 top-0 h-px opacity-85" />
          <GlassPrism className="absolute start-[6%] -bottom-24 w-[26rem] rotate-180 opacity-22 max-lg:hidden" />
          <div className="bg-grain absolute inset-0 opacity-[0.03] max-md:hidden dark:opacity-[0.06]" />
        </div>
      );
  }
});
