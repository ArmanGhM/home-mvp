# PRISM4: Home feature (Package A)

Persian-first, bilingual (FA / EN), RTL + LTR, dark + light. React 19 · TypeScript (strict) · Vite · React Router · Tailwind CSS v4 ·
GSAP + ScrollTrigger · Framer Motion · Lucide.

```bash
npm install
npm run dev         # http://localhost:5173   (dev server: never judge performance here)
npm run typecheck   # tsc -b
npm run lint        # oxlint (0 warnings)
npm test            # vitest (41 tests)
npm run build       # typecheck + production build
npm run preview     # serve the production build: run Lighthouse against THIS
```

`?lang=en` / `?lang=fa` opens a specific language. For canonical/OG/JSON-LD set `VITE_SITE_URL` (see `.env.production.example`).

## Structure

```
src/
├── i18n/                 fa.ts, en.ts (typed by Dictionary), format.ts (numerals, Jalali dates), index.ts
├── app/                  App, providers (I18nProvider, ThemeProvider), router (Home real, others placeholders)
├── features/home/        components (Hero*, About, Team, ProjectsShowcase, Insights, Contact*), hooks, data, pages
└── shared/
    ├── components/       ui/ cards/ media/ icons/ brand/
    ├── layouts/          RootLayout, Navbar, MobileMenu (lazy), Footer, ScrollManager
    ├── animations/       presets, scrollReveal (GSAP, lazy), gsap loader, motionFeatures (Framer, lazy)
    ├── data/ hooks/ types/ utils/ styles/
    └── DESIGN_SYSTEM.md  tokens, i18n, motion and performance rules
```

## How the page stays fast

* Hero entrance is pure CSS and the headline paints on the first frame (LCP = FCP). The heavy cast mounts one frame later.
* Root render, below-the-fold sections, and list items mount as React **transitions** (time-sliced), one idle slice at a time.
* GSAP (≈45 KB gz), Framer Motion (≈35 KB gz), the mobile menu and the form are separate chunks, fetched on first interaction/intent, never at startup.
* Fonts: only Persian + Latin subsets are preloaded; numbers/dates are formatted without `Intl` for fa.
* No layout shift: every deferred block has responsive reserved height; images carry width/height; infinite animations are contained.
* Production-only `<head>` work (font preloads, SEO tags) is in `vite.config.ts` (`prism4Head`).

## Merging into the team repo

1. Copy `src/i18n`, `src/app`, `src/features/home`, `src/shared` (+ `main.tsx`), `public/*`, and the `index.html` inline script/meta.
2. Install: `react-router-dom tailwindcss @tailwindcss/vite gsap framer-motion lucide-react @fontsource-variable/geist @fontsource-variable/vazirmatn`
   (dev: `vite-imagetools vitest jsdom @testing-library/react @testing-library/jest-dom`).
3. Config: `vite.config.ts` (Tailwind + imagetools plugins, `@` alias, `prism4Head`, test block), `tsconfig.app.json` (`strict`, `paths`), `.oxlintrc.json`.
4. Replace the placeholder routes in `app/router/index.tsx` with your feature pages; read content through `useTeam/useProjects/useArticles`.
5. Tokens are plain CSS variables (`shared/styles/tokens.css`); on Tailwind v3 map them in `tailwind.config.js`.

## Placeholders to replace

`shared/data/*.ts` (structure) and `i18n/*.ts` `content.*` (text, **have a native Persian speaker review the translations**), `siteConfig.stats` (hero figures are
placeholders), social links, `storyVideoSrc`. The contact form validates and shows a result but has no backend (`ContactForm` accepts `onSubmit`).
Swiper is intentionally **not** used: the hero slider is a ~100-line state machine (autoplay, pause, keyboard, RTL-aware swipe) and needs no library.
