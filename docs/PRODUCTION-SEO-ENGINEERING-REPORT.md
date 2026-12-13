# PRISM4 Production Engineering & SEO Audit Report

**Repository:** `https://github.com/armin-panahi/PRISM4` (imported as `ArmanGhM/home-mvp`)  
**Production Origin:** `https://home-mvp-five.vercel.app`  
**Date:** 2026-12-13

---

## 1. Executive Summary & Google Search Console Status

- **Google Search Console Ownership Verification:** **Pending real owner token.** No verification tag/token was provided in the engineering brief (`[PASTE THE COMPLETE GOOGLE VERIFICATION META TAG HERE]`). Per policy, no synthetic token was fabricated.
  - **Implemented Infrastructure:** Added a protected `<!-- google-site-verification:start -->` ... `<!-- google-site-verification:end -->` slot in `/index.html` **before** `<!-- seo:head:start -->` so static prerendering never overwrites it. Also added `prismGoogleVerificationPlugin()` in `/vite.config.ts` and documented `GOOGLE_SITE_VERIFICATION=` in `/.env.example`.
  - **Next Action for Owner:** Either paste the exact `<meta name="google-site-verification" content="..." />` tag inside those markers in `/index.html` or set `GOOGLE_SITE_VERIFICATION=<token>` in the Vercel build environment, deploy, inspect `<head>` on `https://home-mvp-five.vercel.app/`, and trigger verification inside Google Search Console.

---

## 2. Implemented Architecture Upgrades (Phases 2–10)

### 2.1 Crawlable Bilingual URL Architecture (`/en` + Unprefixed Persian)

- Created `/src/shared/seo/localePath.ts` (`extractLocaleFromPathname`, `stripLocalePrefix`, `localizePath`, `getAlternateLocalePaths`) and `/src/shared/components/LocaleLink.tsx`.
- Expanded `/src/app/router/routes.tsx` to serve both Persian default routes (`/`, `/team`, `/team/:slug`, `/projects`, `/projects/:id`, `/blog`, `/blog/:slug`) and English canonical equivalents (`/en`, `/en/team`, `/en/team/:slug`, `/en/projects`, `/en/projects/:id`, `/en/blog`, `/en/blog/:slug`).
- Updated `/src/shared/prism-design/layouts/DesignProviders.tsx` so active locale is derived strictly from the URL pathname (overriding `localStorage`), while language switches navigate cleanly to the reciprocal localized URL preserving `?query` and `#hash`.
- Migrated all internal `<Link>` instances across shared layout, cards, and feature views to `<LocaleLink>`.

### 2.2 Reciprocal `hreflang`, Canonicalization & Schema.org JSON-LD

- Refactored `/src/shared/seo/resolvePageSeo.ts`, extracted `/src/shared/seo/schemaBuilders.ts`, and extracted `/src/shared/data/project-categories.ts`.
- Every indexable FA and EN route emits self-referencing `<link rel="canonical">`, three `<link rel="alternate">` tags (`hreflang="fa"`, `hreflang="en"`, and `hreflang="x-default"` pointing to the Persian canonical URL), and locale-specific JSON-LD (`Organization`, `WebSite`, `ProfilePage`/`Person`, `SoftwareApplication`/`CreativeWork`, `TechArticle`, `BreadcrumbList`).
- Filtered/paginated routes (`?member=`, `?tag=`, `?q=`, `?page=`) emit clean base canonicals with `robots: noindex, follow`. Unknown routes/entities emit `robots: noindex, nofollow` with canonical and `hreflang` alternates omitted.

### 2.3 SSR Static Prerendering & Guarded Client Hydration

- Expanded `/scripts/prerender-seo.mjs` to prerender all **98 indexable routes** (49 Persian + 49 English) plus `404.html`, writing both clean-URL `<route>.html` and `<route>/index.html` artifacts, setting `<html lang dir class="dark" data-route>`, injecting route-specific CSS/modulepreloads from `dist/.vite/manifest.json` (preventing SSR FOUC), preloading the Hero LCP portrait **only** on `/` and `/en`, and generating the 98-URL bilingual `sitemap.xml`.
- Upgraded `/src/main.tsx` to resolve lazy initial routes via `resolveRoutesForLocation` (`src/app/router/router.ts`) and hydrate via `hydrateRoot` only when `#root` has prerendered children, `document.documentElement.lang` matches the URL locale, `data-route` matches the pathname, and `window.location.search` is empty (safely using `createRoot` for filtered URLs and fallback pages).
- Fixed SSR/client hydration mismatches in `Reveal.tsx`, `usePerformanceProfile.ts`, `useHeroSlider.ts`, `NotFoundPage.tsx`, and `DesignProviders.tsx`.

### 2.4 Performance, Bundle Decoupling & Social OpenGraph Cards

- Added route-level `lazy()` splitting in `src/app/router/routes.tsx`, lazy-loaded `CodePlayground` inside `ArticlePage.tsx`, and decoupled `src/shared/data/project-details.ts` (`203.71 kB`) out of `resolvePageSeo.ts` so project dossiers load only on project detail routes.
- Removed global member-portrait preloads from `prismPreloadPlugin()` in `vite.config.ts` so only the bundled Geist Latin `.woff2` font is globally preloaded.
- Generated 9 route-specific `1200×630` PNG social cards in `/public/og/articles/*.png` and mapped member avatars and project screenshots cleanly in `resolvePageSeo.ts`.
- Made `package.json` `"build"` portable across platforms (removed Unix-only `NODE_ENV=production`).
- Modularized `ProjectDetailPage.tsx` and `ProjectsListPage.tsx` by extracting `projectDetailCopy.ts`, `ProjectLightbox.tsx`, and `MobileProjectsFilterSheet.tsx`.
- Fixed mobile touch target width (`min-width: 24px`) on Hero slider dot controls in `HeroVisual.module.css`, lifting mobile Lighthouse Accessibility from `97` to `100`.

---

## 3. Verification Evidence

### 3.1 Bundle Footprint (`node scripts/report-bundle.mjs`)

- **Previous baseline (Phase 2 prior pass):**
  - Initial static JS: `1189.91 kB` (`346.64 kB` gzip)
  - Initial static CSS: `341.51 kB` (`59.54 kB` gzip)
- **Current production build (`dist/`):**
  - Initial static JS: **`944.47 kB`** (**`289.89 kB` gzip**) — **`-245.44 kB` raw / `-56.75 kB` gzip**
  - Entry `index` chunk: **`213.42 kB`** (`59.65 kB` gzip, down from `472.06 kB`)
  - Initial static CSS: **`115.41 kB`** (**`21.32 kB` gzip**, down from `341.51 kB` / `59.54 kB` gzip)
  - Deferred chunks: `project-dossiers` (`203.71 kB`), `HomePage` (`179.59 kB`), `ProjectsListPage` (`51.47 kB`), `ProjectDetailPage` (`45.37 kB`), `TeamPage` (`30.42 kB`), `BlogPage` (`29.82 kB`), `MemberPage` (`27.80 kB`), `ArticlePage` (`24.41 kB`), `CodePlayground` (`15.48 kB`).

### 3.2 Automated Unit, Integration, Blog & Browser E2E Suites

- **Vitest (`npm test`):** **19 files / 102 tests passed** (covering bilingual routing, 98 SEO routes, `hreflang`, JSON-LD, `SeoHead`, real `renderToString` + `hydrateRoot` round-trips, URL-over-storage precedence, and all feature flows).
- **Node blog & disk asset tests (`npm run test:blog`):** **6 tests passed** (validates articles, storage resilience, `index.html` verification markers outside `seo:head`, and all 9 `/public/og/articles/*.png` files on disk).
- **Playwright Real-Browser E2E (`npm run test:e2e`, Chromium headless against `vite preview`):** **Passed** across desktop (`1366×768`) and mobile (`390×844`) with zero console errors, zero uncaught page errors, zero React hydration mismatches, and zero horizontal overflow (`/` FA, `/en`, `/team`, `/en/team/armin-panahi`, `/projects`, `/en/projects/sam-market`, `/blog`, `/en/blog/reading-lighthouse`, 404, query-preserving language switching on `/projects?tag=React`, reload theme persistence, lazy `CodePlayground` execution, blog search/pagination, and inline form validation).

### 3.3 Lighthouse Measurements (Local `vite preview` on `dist/`)

Measured directly with `lighthouse` CLI (`13.8.0`) against `http://127.0.0.1:4179` using headless Chromium:

| Route & Preset         | Performance | Accessibility | Best Practices | SEO |   FCP |   LCP | CLS |      TBT |
| ---------------------- | ----------: | ------------: | -------------: | --: | ----: | ----: | --: | -------: |
| `/` (Mobile default)   |          70 |           100 |            100 | 100 | 1.2 s | 2.1 s |   0 | 3,010 ms |
| `/` (Desktop)          |          89 |           100 |            100 | 100 | 0.3 s | 0.5 s |   0 |   270 ms |
| `/en` (Mobile default) |          70 |           100 |            100 | 100 | 1.2 s | 2.1 s |   0 | 3,160 ms |
| `/en` (Desktop)        |          90 |           100 |            100 | 100 | 0.3 s | 0.5 s |   0 |   260 ms |

_Note: Local mobile runs under Lighthouse's simulated 4× CPU slowdown on a single container core; real Vercel Edge/CDN TTFB & caching headers should be re-audited post-deploy._
