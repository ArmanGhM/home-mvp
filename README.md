# PRISM4

PRISM4 is a four-person frontend bootcamp capstone: a collaborative team portfolio built with React, strict TypeScript, Vite, and React Router. The application includes a Home page, team directory and member details with downloadable PDF resumes, a 32-project directory and rich dossiers, a technical blog with interactive code playgrounds, and 404 handling. The shared visual shell supports Persian (RTL, default `/`) and English (LTR, `/en`), light and dark themes, and build-time static SEO prerendering across 98 localized routes.

- **Repository:** [`ArmanGhM/home-mvp`](https://github.com/ArmanGhM/home-mvp)
- **Production:** [https://home-mvp-five.vercel.app/](https://home-mvp-five.vercel.app/)

For historical implementation context from earlier team milestones and PRs, see [decisions](docs/DECISIONS.md) and [AI usage](AI-USAGE.md).

## Getting started

Install Node.js 24 (recorded in `.nvmrc`; `package.json` supports `>=22`) and npm, then install from the committed `package-lock.json` using `npm ci`:

```sh
git clone https://github.com/ArmanGhM/home-mvp.git
cd home-mvp
npm ci
npm run dev
```

`main` is the production deployment branch. For ongoing team development, create task branches from `features`, send PRs to `features`, and merge `features` into `main` via release PRs. Do not commit directly to shared branches.

Optional build-time environment variables (see `.env.example`):

- `GOOGLE_SITE_VERIFICATION`: optional Google Search Console verification token injected at build time into the protected slot in `index.html`. Leave unset unless supplying a real owner token; ownership verification remains pending until a real token is configured and deployed.
- `VITE_SITE_URL`: optional canonical site origin override (defaults to `https://home-mvp-five.vercel.app`).

## Commands

- `npm run dev`: start the Vite development server on port `3000`.
- `npm run typecheck`: run strict TypeScript checking (`tsc -b`).
- `npm run lint`: run ESLint with zero warnings allowed.
- `npm run format`: format files with Prettier.
- `npm run format:check`: check formatting without writing files.
- `npm test`: run Vitest unit and component/integration tests (currently 19 files / 101 tests; `scripts/blog.test.mjs` is excluded).
- `npm run test:blog`: run `scripts/blog.test.mjs` (6 tests) with the Node test runner.
- `npm run validate:blog`: validate article data, including development fixtures (9 articles).
- `npm run build`: validate blog data, compile TypeScript, build `dist`, and prerender 98 bilingual static routes + `404.html` + `sitemap.xml`.
- `npm run preview`: serve the existing production build locally.
- `npm run test:e2e`: run the headless Chromium Playwright suite (`scripts/e2e-browser.mjs`) against the production preview (`dist`).
- `npm run check`: run `format:check`, `lint`, `typecheck`, `test`, `test:blog`, and `build` in sequence.

### Production bundle report

From the repository root, build before generating a report:

```sh
npm run build
node scripts/report-bundle.mjs
```

The report reads `dist/.vite/manifest.json` and traverses entry chunks and their static imports. It reports initial static JavaScript and CSS in raw and gzip-compressed decimal kB, excluding dynamic imports, images, fonts, and network/cache effects. See [Contributing](CONTRIBUTING.md) for the full verification workflow.

## Structure and ownership

- `src/app`: application composition and routing; package B. The production route tree is in `src/app/router/routes.tsx`.
- `src/features/home`: Home, team identity, slider, section previews, and contact form; package A.
- `src/features/team`: team directory, member details, and resumes; package B.
- `src/features/projects`: projects directory, dossiers, search, and URL-backed filters; package C.
- `src/features/blog`: blog listing, article details, and interactive `CodePlayground`; package D.
- `src/shared/data` and `src/shared/types`: canonical records, selectors, and domain types.
- `src/shared/components`: canonical reusable cards and shared components.
- `src/shared/layouts`: `SiteLayout`, `BlogShell`, language context, and preference helpers. `SiteLayout` owns the shared page shell; `BlogShell` provides the blog reading surface.
- `src/shared/prism-design`: integrated visual components, animation presets, hooks, translation dictionaries (`fa.ts`, `en.ts`), design providers, and scoped styles.
- `src/shared/seo`: bilingual URL locale helpers, page SEO & Schema.org JSON-LD resolution, `SeoHead`, and HTML head rendering.
- `src/shared/styles/tokens.css`: base tokens used by existing feature styles.
- `scripts`: blog validation/tests, static SEO prerendering (`prerender-seo.mjs`), Playwright E2E checks (`e2e-browser.mjs`), and production bundle reporting (`report-bundle.mjs`).
- `public/resumes`: real member PDFs only; do not add fabricated resumes.
- `.github/workflows/ci.yml`: runs `npm ci`, `npm run check`, Playwright Chromium headless-shell installation, and `npm run test:e2e` on pushes to and PRs targeting `main` or `features`.

See [startup tasks](docs/STARTUP.md) for historical setup context, [decisions](docs/DECISIONS.md) for implementation choices, [shared contracts](docs/CONTRACTS.md) for architecture and data rules, and [the production SEO & engineering report](docs/PRODUCTION-SEO-ENGINEERING-REPORT.md) for the latest audit results.

## Routes

The Persian canonical routes are `/`, `/team`, `/team/:slug`, `/projects`, `/projects/:id`, `/blog`, and `/blog/:slug`. English equivalents live under `/en` (`/en`, `/en/team`, `/en/team/:slug`, `/en/projects`, `/en/projects/:id`, `/en/blog`, and `/en/blog/:slug`), with catch-all and unknown-entity 404 handling. The Home contact section is reachable at `/#contact` (or `/en#contact`).

## Shared layout, appearance, and contact form

`SiteLayout` wraps the router outlet in `DesignProviders` and renders one shared Header, Footer, and mobile navigation. Blog routes add `BlogShell` around the main reading content, not a second application shell. Active language (`fa` or `en`) is derived from the URL pathname (`/` vs `/en/...`) and synchronized to `prism4-lang`, while theme preferences continue to use `prism4-theme` (`dark` default).

`ContactForm` (`src/features/home/components/ContactForm.tsx`) validates `name`, `email`, `subject`, and `message` locally, focuses the first invalid field, prevents duplicate submissions, and renders accessible localized feedback. It accepts an optional async `onSubmit` callback (used for testing or custom overrides); when `onSubmit` is not provided, form submissions send a JSON `POST` request to the configured Formspree endpoint (`https://formspree.io/f/mgayvndb`) and display inline success or server error feedback.

## Branch workflow

`main` is the production deployment branch for `https://home-mvp-five.vercel.app/`. Create task branches from `features` and target `features` in development PRs. Release PRs go from `features` to `main`. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Team responsibilities

Assignments describe package ownership:

- A — Arman Gholamali: Home, design system, layout, and theme.
- B — Armin Panahi (team lead): Team, resumes, routing, 404, and optional print resumes.
- C — Sam Ghorbani: Projects, search, filters, Vitest setup, and optional command palette.
- D — Amirhossein Feizi: Blog, Docker, CI, deployment, and Lighthouse coordination.

## Verification status

Local verification on the current revision confirms:

- Clean `npm ci` from `package-lock.json` and `npm ls --depth=0` succeed with zero missing or invalid direct dependencies.
- `npm run check` passes (`format:check`, `lint`, `typecheck`, 19 Vitest files / 101 tests, 6 Node blog tests, validation of 9 articles including development fixtures, and `npm run build` producing 98 prerendered routes + `404.html` + `sitemap.xml`).
- `npm run test:e2e` passes in headless Chromium against the production preview (`dist`).
- Google Search Console ownership verification remains pending a real owner token, and live Vercel deployment verification on `https://home-mvp-five.vercel.app/` must be confirmed externally after pushing and deploying.
