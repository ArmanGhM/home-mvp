import { memo } from 'react';
import { Parallax } from '@/shared/components/ui/Parallax';

export const HeroBackdrop = memo(function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -top-[var(--header-height)] bottom-0 -z-10 overflow-hidden [contain:strict]"
    >
      {}
      <div
        className="absolute inset-0 opacity-70 max-md:hidden dark:opacity-95"
        style={{
          backgroundImage:
            'conic-gradient(from 212deg at 74% 26%, rgb(255 176 0 / 0.18), rgb(255 90 0 / 0.09) 20%, rgb(107 124 255 / 0.08) 38%, rgb(138 92 246 / 0.04) 48%, transparent 58%)',
        }}
      />

      {}
      <div className="px-layer absolute start-[16%] -top-56 size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_90_0/0.2),transparent)] opacity-65 [--k:5px] max-md:hidden dark:opacity-95" />
      <div className="px-layer absolute -start-64 -bottom-72 size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_176_0/0.26),transparent)] opacity-55 [--k:-6px] max-md:hidden dark:opacity-100" />
      <div className="px-layer absolute -end-32 -top-24 size-[36rem] rounded-full bg-[radial-gradient(closest-side,var(--prism-cool),transparent)] opacity-60 [--k:4px] max-md:hidden dark:opacity-95" />

      {}
      <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_85%_65%_at_50%_0%,rgb(255_105_0/0.16),transparent)] md:hidden" />

      <Parallax distance={50} scope="section" className="absolute inset-0">
        <div className="bg-grid absolute inset-0 max-md:hidden" />
        <svg
          viewBox="0 0 420 380"
          fill="none"
          className="absolute -end-24 top-16 hidden w-[40rem] md:block"
        >
          <path d="M210 10 404 364H16Z" className="stroke-accent/30" />
          <path d="M210 92 342 332H78Z" className="stroke-indigo-400/22" />
          <path d="M210 156 290 302H130Z" className="stroke-prism-300/18" />
          <line x1="210" y1="10" x2="210" y2="364" className="stroke-prism-300/18" />
          <line x1="78" y1="332" x2="342" y2="180" className="stroke-indigo-400/12" />
        </svg>
        <svg
          viewBox="0 0 120 108"
          fill="none"
          className="absolute start-[45%] bottom-28 hidden w-24 lg:block"
        >
          <path d="M60 4 116 104H4Z" className="stroke-accent/40" />
          <path d="M60 4v100" className="stroke-indigo-400/25" />
        </svg>
      </Parallax>

      <div className="bg-grain absolute inset-0 opacity-[0.045] max-md:hidden dark:opacity-[0.08]" />
      <div className="to-canvas absolute inset-x-0 bottom-0 h-44 bg-linear-to-b from-transparent" />
      <span className="prism-seam absolute inset-x-[12%] bottom-0 h-px opacity-55" />
    </div>
  );
});
