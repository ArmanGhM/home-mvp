# PRISM4 Production Engineering & SEO Audit Report

**Repository:** [`ArmanGhM/home-mvp`](https://github.com/ArmanGhM/home-mvp) (baseline `main` commit `16906c80c270e494e6becceab64d973ce8d2b334`)  
**Production Origin:** `https://home-mvp-five.vercel.app`  
**Audit Date:** 2026-12-13

---

## 1. Executive Summary & CI / Lockfile Resolution

### 1.1 Exact Reason for Original `npm ci` Failure & Lockfile Fix

- **Root Cause:** `package.json` declared `lighthouse` (`^13.8.0`) and `playwright-core` (`^1.66.0`) in `devDependencies`, but those direct entries were missing from the root package metadata in `package-lock.json`, causing `npm ci` in GitHub Actions to fail immediately with a lockfile mismatch. In addition, `.github/workflows/ci.yml` referenced `node-version-file: .nvmrc`, while `.nvmrc` had been removed during repository normalization.
- **Lockfile & Node Version Changes:**
  - Regenerated `package-lock.json` (`lockfileVersion: 3`) with npm `10.9.9` (`npm install --package-lock-only`) preserving all existing dependency versions in `package.json` (6 direct `dependencies`, 17 direct `devDependencies` including `lighthouse` and `playwright-core`, 306 total audited packages). No lockfile entries were manually fabricated.
  - Restored `.nvmrc` (`24`) so `.github/workflows/ci.yml` (`node-version-file: .nvmrc`) resolves consistently in GitHub Actions.
- **Clean Install Verification:**
  - Executed `rm -rf node_modules && npm ci`: added `299` packages, audited `306` packages, reported `0` vulnerabilities, exited `0`.
  - Executed `npm ls --depth=0`: exited `0` with all 23 direct dependencies/devDependencies resolved and zero invalid or missing packages.

### 1.2 Google Search Console Ownership Status

- **Ownership Verification:** **Pending real owner token.** No verification token is committed in the repository, and no synthetic token was added.
- **Preserved Infrastructure Verification:**
  - Confirmed `<!-- google-site-verification:start -->` ... `<!-- google-site-verification:end -->` in `/index.html` remains positioned outside `<!-- seo:head:start -->` ... `<!-- seo:head:end -->`.
  - Verified with a temporary test build (`GOOGLE_SITE_VERIFICATION=test-verify-token npm run build`) that `prismGoogleVerificationPlugin()` in `/vite.config.ts` injects `<meta name="google-site-verification" ... />` inside `<head>`, `scripts/prerender-seo.mjs` preserves it across `dist/index.html`, `dist/en.html`, `dist/team/index.html`, and `dist/404.html`, and the tag appears **exactly once** per document.
  - Rebuilt cleanly without `GOOGLE_SITE_VERIFICATION` afterward so no synthetic verification tag remains in `dist/`.
- **Remaining Owner Action:** Supply the real token via `GOOGLE_SITE_VERIFICATION=<token>` in the Vercel build environment (or paste the exact Google Search Console `<meta>` tag inside the slot in `/index.html`), deploy to `https://home-mvp-five.vercel.app/`, confirm the meta tag in the live `<head>`, and complete ownership verification in Google Search Console.

---

## 2. Implemented Architecture & Production Readiness Audit

### 2.1 Crawlable Bilingual URLs, Canonicals, `hreflang`, and JSON-LD

- Persian canonical routes (`/`, `/team`, `/team/:slug`, `/projects`, `/projects/:id`, `/blog`, `/blog/:slug`) and English equivalents (`/en`, `/en/team`, `/en/team/:slug`, `/en/projects`, `/en/projects/:id`, `/en/blog`, `/en/blog/:slug`) are served via `src/app/router/routes.tsx`, `src/shared/seo/localePath.ts`, and `src/shared/components/LocaleLink.tsx`.
- `DesignProviders` derives active locale from URL pathname (overriding `localStorage`), while language switches navigate to the reciprocal locale URL preserving `?query` and `#hash`.
- Audited all **98 indexable routes** (49 Persian + 49 English) in `dist/`:
  - Verified **195 prerendered HTML files** (`dist/index.html` plus both `<route>.html` and `<route>/index.html` for the other 97 routes) alongside `dist/404.html`.
  - Confirmed matching `<html lang="fa" dir="rtl">` or `<html lang="en" dir="ltr">`, self-referencing `<link rel="canonical">`, reciprocal `hreflang="fa"`, `hreflang="en"`, and `hreflang="x-default"` (pointing to Persian canonical URL), valid parseable `#prism4-jsonld` Schema.org JSON-LD, and existing `og:image` files on disk (`public/og/prism4-og.jpg`, all 9 `/public/og/articles/*.png` files, member photos, and project screenshots).
  - Verified `dist/404.html` emits `meta[name="robots"][content="noindex, nofollow"]` with canonical and `hreflang` links omitted.
  - Verified `dist/sitemap.xml` and `public/sitemap.xml` contain all 98 URLs with reciprocal `xhtml:link` alternates, and `dist/robots.txt` / `public/robots.txt` declare `Sitemap: https://home-mvp-five.vercel.app/sitemap.xml`.

### 2.2 Guarded Hydration, Contact Form & Code Splitting

- `src/main.tsx` resolves initial lazy routes before router creation and uses `hydrateRoot` only when `#root` has prerendered children, `document.documentElement.lang` matches the URL locale, `data-route` matches the pathname, and `window.location.search` is empty (falling back to `createRoot` on filtered queries or fallback pages).
- `src/features/home/components/ContactForm.tsx` validates `name`, `email`, `subject`, and `message` locally, accepts an optional async `onSubmit` callback, and otherwise posts JSON via `fetch` to `FORMSPREE_ENDPOINT` (`https://formspree.io/f/mgayvndb`).

---

## 3. Verification Evidence (Reproduced on Current Revision)

### 3.1 Quality Workflow Results

Executed locally after lockfile regeneration and final edits:

- `npm ci` (after `rm -rf node_modules`): **Passed** (`299` packages added, `306` audited, `0` vulnerabilities).
- `npm ls --depth=0`: **Passed** (`0` missing or invalid direct dependencies).
- `npm run format:check`: **Passed** (`prettier --check .`).
- `npm run lint`: **Passed** (`eslint . --max-warnings 0`).
- `npm run typecheck`: **Passed** (`tsc -b --pretty false`).
- `npm test`: **Passed** — **19 test files / 101 tests passed** (corrected from the previous report's stale count of 102).
- `npm run test:blog`: **Passed** — **6 Node tests passed** in `scripts/blog.test.mjs`.
- `npm run validate:blog`: **Passed** — **9 articles validated** (including development fixtures).
- `npm run build`: **Passed** (`vite build` + `scripts/prerender-seo.mjs` prerendering **98 indexable routes + `404.html` + bilingual `sitemap.xml`**).
- `npm run test:e2e`: **Passed** — Playwright headless Chromium (`scripts/e2e-browser.mjs`) against `vite preview` across desktop (`1366×768`) and mobile (`390×844`) with zero console errors, zero page errors, and zero horizontal overflow.

### 3.2 Current Bundle Footprint (`node scripts/report-bundle.mjs`)

Measured from `dist/.vite/manifest.json` on the current build:

- `assets/index-BM1uz5wS.js`: `213.43 kB` (`59.65 kB` gzip)
- `assets/react-runtime-CQ3dItyL.js`: `430.90 kB` (`128.38 kB` gzip)
- `assets/blog-content-h-KWf2Q-.js`: `99.64 kB` (`32.62 kB` gzip)
- `assets/router-D_Qd-g-U.js`: `97.42 kB` (`31.58 kB` gzip)
- `assets/motion-D1pdwMtc.js`: `94.30 kB` (`33.93 kB` gzip)
- `assets/icons-DiSMNR92.js`: `8.35 kB` (`3.46 kB` gzip)
- `assets/rolldown-runtime-Dl_DZoUm.js`: `0.59 kB` (`0.36 kB` gzip)
- `assets/index-C4HIwdaR.css`: `115.41 kB` (`21.32 kB` gzip)
- **Initial static JS total:** **`944.63 kB`** (**`289.96 kB` gzip**)
- **Initial static CSS total:** **`115.41 kB`** (**`21.32 kB` gzip**)
- _Excludes dynamic route chunks (such as `project-dossiers` `203.71 kB`, `HomePage` `179.59 kB`), images, fonts, and network/cache effects._

### 3.3 CI Workflow Integration (`.github/workflows/ci.yml`)

- Updated `.github/workflows/ci.yml` (`Quality checks & E2E`) to run in a single `ubuntu-latest` job using `.nvmrc`:
  1. `npm ci`
  2. `npm run check` (`format:check`, `lint`, `typecheck`, `test`, `test:blog`, and `build` producing `dist/` once)
  3. `npx playwright-core install --with-deps --only-shell chromium` (installs only Chromium headless shell + OS dependencies, avoiding Firefox/WebKit/full-browser downloads)
  4. `npm run test:e2e` (runs `scripts/e2e-browser.mjs` against `vite preview` serving the already-built `dist/`)
- Updated `scripts/e2e-browser.mjs` (`resolveBrowserExecutable`) so `CI=true` lets `playwright-core` launch its own installed Chromium headless shell rather than picking up an unrelated runner Chrome binary.
- **CI Execution Status:** All underlying commands (`npm ci`, `npm run check`, `npm run test:e2e`) passed locally; actual GitHub Actions runner execution occurs on push/PR to `main` or `features`.

### 3.4 Lighthouse Spot-Check & Previous Report Corrections

- Verified `/` (Mobile default) locally with `lighthouse` (`13.8.0`) against `vite preview`: **Performance `70` / Accessibility `100` / Best Practices `100` / SEO `100`** (matching the prior report's mobile `/` scores). Desktop and `/en` Lighthouse tables from the earlier 2026-12-13 pass were not re-measured in this final pass.
- Corrected prior report figures that did not match reproduction on the current codebase: Vitest total (`101` tests, not `102`) and initial static bundle totals (`944.63 kB` / `289.96 kB` gzip JS and `115.41 kB` / `21.32 kB` gzip CSS, not `944.47 kB` / `289.89 kB` gzip).

### 3.5 Production Deployment Verification Status

- **Live Production (`https://home-mvp-five.vercel.app/`) Not Verified Directly:** This audit ran inside an isolated workspace container without pushing commits or querying the live Vercel deployment after edits. Live deployment headers (`vercel.json`), HTTP 404 status behavior on unknown routes, CDN caching, and post-deploy Google Search Console ownership verification must be verified externally once the updated branch is pushed and deployed.
