# PRISM4 Production Engineering & SEO Audit Report

**Repository:** [`ArmanGhM/home-mvp`](https://github.com/ArmanGhM/home-mvp) (latest reported remote commit `5b278e3246220df25494001ca4649111ab043b16`; prior baseline `16906c80c270e494e6becceab64d973ce8d2b334`)  
**Production Origin:** `https://home-mvp-five.vercel.app`  
**Audit Date:** 2026-12-13

---

## 1. Executive Summary & CI / Lockfile Resolution

### 1.1 Exact Reason Previous CI Run Failed & Resolution

- **Failing CI Run:** [`49160192689`](https://github.com/ArmanGhM/home-mvp/actions/runs/49160192689) on commit `5b278e3246220df25494001ca4649111ab043b16` (Node.js `24.22.3`, npm `11.19.1`).
- **Root Cause (Reproduced Locally):**
  1. The previous `package-lock.json` had been generated via `npm install --package-lock-only` while a Linux `node_modules` tree was already present on disk. As a result, `npm@10.9.9` wrote only the Linux `x64` packages from `node_modules` and omitted cross-platform `optionalDependencies` records (`fsevents@2.3.3`, `napi-windows-process-start-time@0.1.0`, and non-`linux-x64` bindings for `@tailwindcss/oxide`, `lightningcss`, and `rolldown`).
  2. Unlike `npm@10.9.9 ci` on Linux (which accepted the Linux-filtered lockfile), GitHub Actions ran `npm@11.19.1 ci`, which strictly validates all declared `optionalDependencies` across platforms against `package-lock.json` and failed with `EUSAGE: Missing: ... from lock file`. Reproducing with `npx --yes npm@11.19.1 ci --dry-run` in this Linux container produced the exact same `Missing:` errors for `@tailwindcss/oxide-*`, `lightningcss-*`, `@rolldown/binding-*`, `fsevents@2.3.3`, and `napi-windows-process-start-time@0.1.0`.
- **Applied Fixes (CI Alignment + Clean Lockfile Regeneration):**
  1. **Aligned CI npm version (`npm@10.9.9`):** Updated `.github/workflows/ci.yml` to install `npm@10.9.9` after `actions/setup-node@v4` (keeping Node.js 24 from `.nvmrc`), print `node --version` and `npm --version`, assert `npm --version` equals `10.9.9`, and run `npm ci` and `npm ls --depth=0` before `npm run check`.
  2. **Regenerated `package-lock.json` from a genuinely clean state:** Removed `node_modules` and `package-lock.json`, then ran `npm install --package-lock-only` with `npm@10.9.9` so all 343 resolved packages and cross-platform optional records are present (`@tailwindcss/oxide` ×19, `lightningcss` ×12, `rolldown` ×18, `fsevents` ×1, `napi-windows-process-start-time` ×1) without `--omit=optional` or manual edits.
  3. **Verified Compatibility Across Both npm Versions:**
     - Local Linux clean `npm ci` (`npm@10.9.9` on Node `v22.23.5`): added `302` packages, audited `309` packages, `0` vulnerabilities, exited `0`.
     - `npm ls --depth=0`: exited `0` with all 23 direct dependencies/devDependencies resolved and zero invalid or missing packages.
     - `npx --yes npm@11.19.1 ci --dry-run`: also succeeded (`up to date`), confirming the regenerated lockfile satisfies both `npm@10.9.9` and `npm@11.19.1`.

### 1.2 GitHub Actions Run Status

- **Exact npm version configured in CI:** `10.9.9` (explicitly installed via `npm install -g npm@10.9.9` and verified before `npm ci`).
- **New GitHub Actions run URL:** **Pending commit and push.** This workspace container has no `.git` directory or push access, and repository rules prohibit assistant-initiated commits/pushes. All CI workflow commands (`npm ci`, `npm ls --depth=0`, `npm run check`, and `npm run test:e2e`) passed locally in Linux; the updated files must be pushed to `ArmanGhM/home-mvp` and the resulting GitHub Actions run checked before marking remote CI green.

### 1.3 Google Search Console Ownership Status

- **Ownership Verification:** **Pending real owner token.** No verification token is committed in the repository, and no synthetic token was added.
- **Preserved Infrastructure Verification:**
  - Confirmed `<!-- google-site-verification:start -->` ... `<!-- google-site-verification:end -->` in `/index.html` remains positioned outside `<!-- seo:head:start -->` ... `<!-- seo:head:end -->`.
  - Verified with a temporary test build (`GOOGLE_SITE_VERIFICATION=test-verify-token npm run build`) that `prismGoogleVerificationPlugin()` in `/vite.config.ts` injects `<meta name="google-site-verification" ... />` inside `<head>`, `scripts/prerender-seo.mjs` preserves it across `dist/index.html`, `dist/en.html`, `dist/team/index.html`, and `dist/404.html`, and the tag appears **exactly once** per document. Rebuilt cleanly without `GOOGLE_SITE_VERIFICATION` afterward.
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

### 3.1 Local Ubuntu Container Verification Results

Executed locally after clean lockfile regeneration and final edits:

- `rm -rf node_modules && npm ci` (`npm@10.9.9` on Linux): **Passed** (`302` packages added, `309` audited, `0` vulnerabilities).
- `npm ls --depth=0`: **Passed** (`0` missing or invalid direct dependencies).
- `npx --yes npm@11.19.1 ci --dry-run`: **Passed** (verified the regenerated lockfile also satisfies npm 11's strict optional dependency check).
- `npm run format:check`: **Passed** (`prettier --check .`).
- `npm run lint`: **Passed** (`eslint . --max-warnings 0`).
- `npm run typecheck`: **Passed** (`tsc -b --pretty false`).
- `npm test`: **Passed** — **19 test files / 101 tests passed**.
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

### 3.3 CI Workflow Configuration (`.github/workflows/ci.yml`)

- Updated `.github/workflows/ci.yml` (`Quality checks & E2E`) to run in a single `ubuntu-latest` job using `.nvmrc` (`24`):
  1. `npm install -g npm@10.9.9` + print/assert `node --version` and `npm --version` = `10.9.9`
  2. `npm ci`
  3. `npm ls --depth=0`
  4. `npm run check` (`format:check`, `lint`, `typecheck`, `test`, `test:blog`, and `build` producing `dist/` once)
  5. `npx playwright-core install --with-deps --only-shell chromium` (installs only Chromium headless shell + OS dependencies, avoiding Firefox/WebKit/full-browser downloads)
  6. `npm run test:e2e` (runs `scripts/e2e-browser.mjs` against `vite preview` serving the already-built `dist/`)
- Updated `scripts/e2e-browser.mjs` (`resolveBrowserExecutable`) so `CI=true` lets `playwright-core` launch its own installed Chromium headless shell rather than picking up an unrelated runner Chrome binary.

### 3.4 Production Deployment & Remote CI Verification Status

- **Remote GitHub Actions & Live Production (`https://home-mvp-five.vercel.app/`) Not Yet Verified:** This isolated workspace container cannot commit, push, trigger GitHub Actions, or inspect a post-push Vercel deployment. After committing and pushing these changes, verify the resulting GitHub Actions workflow run passes all steps, then verify live Vercel HTTP headers, 404 status behavior, and Google Search Console ownership on `https://home-mvp-five.vercel.app/`.
