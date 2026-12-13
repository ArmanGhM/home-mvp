/* global HTMLImageElement, URL, document, fetch, setTimeout, window */
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import console from 'node:console'
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const PREVIEW_PORT = 4173
const PREVIEW_URL = `http://127.0.0.1:${PREVIEW_PORT}`
const SITE_ORIGIN = 'https://home-mvp-five.vercel.app'
const PERSIAN_RE = /[\u0600-\u06FF]/

function resolveBrowserExecutable() {
  if (
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH &&
    fs.existsSync(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH)
  ) {
    return process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
  }
  if (process.env.CI) {
    return undefined
  }
  const candidates = [
    '/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome',
  ]

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate
  }
  return undefined
}

async function waitForServer(url, timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url)
      if (response.ok) return
    } catch {
      // Server not listening yet
    }
    await new Promise((resolve) => setTimeout(resolve, 150))
  }
  throw new Error(`Timed out waiting for preview server at ${url}`)
}

async function assertNoHorizontalOverflow(page, label) {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }))
  assert.ok(
    metrics.scrollWidth <= metrics.innerWidth + 1,
    `Horizontal overflow detected on ${label}: scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`,
  )
}

function attachErrorCollector(page) {
  const errors = []
  const onConsole = (msg) => {
    if (msg.type() === 'error') {
      errors.push(`console.error: ${msg.text()}`)
    }
  }
  const onPageError = (err) => {
    errors.push(`pageerror: ${err.message}`)
  }
  page.on('console', onConsole)
  page.on('pageerror', onPageError)
  return {
    errors,
    assertClean(label) {
      assert.deepEqual(errors, [], `Runtime console/page errors on ${label}: ${errors.join(' | ')}`)
    },
    clear() {
      errors.length = 0
    },
  }
}

if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  throw new Error('dist/index.html missing — run npm run build before npm run test:e2e')
}

const viteCli = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js')
const previewProc = spawn(
  process.execPath,
  [viteCli, 'preview', '--host', '127.0.0.1', '--port', String(PREVIEW_PORT), '--strictPort'],
  {
    cwd: rootDir,
    stdio: ['ignore', 'pipe', 'pipe'],
  },
)

let browser

try {
  await waitForServer(PREVIEW_URL)

  const executablePath = resolveBrowserExecutable()
  browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  })

  // 1. Desktop checks across direct prerendered FA & EN routes
  const desktopCtx = await browser.newContext({ viewport: { width: 1366, height: 768 } })
  const page = await desktopCtx.newPage()
  const collector = attachErrorCollector(page)

  const directRoutes = [
    { path: '/', lang: 'fa', dir: 'rtl', canonical: `${SITE_ORIGIN}/`, checkEnNoFa: false },
    { path: '/en', lang: 'en', dir: 'ltr', canonical: `${SITE_ORIGIN}/en`, checkEnNoFa: true },
    { path: '/team', lang: 'fa', dir: 'rtl', canonical: `${SITE_ORIGIN}/team`, checkEnNoFa: false },
    {
      path: '/en/team/armin-panahi',
      lang: 'en',
      dir: 'ltr',
      canonical: `${SITE_ORIGIN}/en/team/armin-panahi`,
      checkEnNoFa: true,
    },
    {
      path: '/projects',
      lang: 'fa',
      dir: 'rtl',
      canonical: `${SITE_ORIGIN}/projects`,
      checkEnNoFa: false,
    },
    {
      path: '/en/projects/sam-market',
      lang: 'en',
      dir: 'ltr',
      canonical: `${SITE_ORIGIN}/en/projects/sam-market`,
      checkEnNoFa: true,
    },
    {
      path: '/blog',
      lang: 'fa',
      dir: 'rtl',
      canonical: `${SITE_ORIGIN}/blog`,
      checkEnNoFa: false,
    },
    {
      path: '/en/blog/reading-lighthouse',
      lang: 'en',
      dir: 'ltr',
      canonical: `${SITE_ORIGIN}/en/blog/reading-lighthouse`,
      checkEnNoFa: true,
    },
  ]

  for (const item of directRoutes) {
    collector.clear()
    const response = await page.goto(`${PREVIEW_URL}${item.path}`, { waitUntil: 'networkidle' })
    assert.equal(response?.status(), 200, `Expected 200 for ${item.path}`)

    const docMeta = await page.evaluate(() => {
      const main = document.querySelector('main')
      const h1 = main?.querySelector('h1')
      const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href')
      const hreflangs = Array.from(
        document.querySelectorAll('link[rel="alternate"][hreflang]'),
        (el) => el.getAttribute('hreflang'),
      )
      return {
        lang: document.documentElement.lang,
        dir: document.documentElement.dir,
        h1Text: h1?.textContent?.trim() ?? '',
        mainText: main?.textContent ?? '',
        canonical,
        hreflangs,
        jsonLd: document.querySelector('#prism4-jsonld')?.textContent ?? '',
      }
    })

    assert.equal(docMeta.lang, item.lang, `Wrong lang on ${item.path}`)
    assert.equal(docMeta.dir, item.dir, `Wrong dir on ${item.path}`)
    assert.ok(docMeta.h1Text.length > 0, `Empty h1 on ${item.path}`)
    assert.equal(docMeta.canonical, item.canonical, `Wrong canonical on ${item.path}`)
    assert.deepEqual(docMeta.hreflangs, ['fa', 'en', 'x-default'])
    assert.doesNotThrow(() => JSON.parse(docMeta.jsonLd), `Invalid JSON-LD on ${item.path}`)

    if (item.checkEnNoFa) {
      assert.equal(
        PERSIAN_RE.test(docMeta.mainText),
        false,
        `Unexpected Persian text leaked into EN route ${item.path}`,
      )
    }

    await assertNoHorizontalOverflow(page, `desktop ${item.path}`)
    collector.assertClean(`desktop ${item.path}`)
  }

  // Verify hero LCP image rendered on Home
  await page.goto(`${PREVIEW_URL}/`, { waitUntil: 'networkidle' })
  const heroReady = await page.evaluate(() => {
    const img = document.querySelector('#top img[fetchpriority="high"]')
    return Boolean(img && img instanceof HTMLImageElement && img.complete && img.naturalWidth > 0)
  })
  assert.equal(heroReady, true, 'Hero primary portrait failed to load on /')

  // Verify unknown route 404 handling
  collector.clear()
  await page.goto(`${PREVIEW_URL}/this-route-does-not-exist`, { waitUntil: 'networkidle' })
  const notFoundMeta = await page.evaluate(() => ({
    robots: document.querySelector('meta[name="robots"]')?.getAttribute('content'),
    canonicalCount: document.querySelectorAll('link[rel="canonical"]').length,
    heading: document.querySelector('main h1')?.textContent?.trim(),
  }))
  assert.equal(notFoundMeta.robots, 'noindex, nofollow')
  assert.equal(notFoundMeta.canonicalCount, 0)
  assert.ok(notFoundMeta.heading)
  collector.assertClean('desktop 404')

  // 2. Interactive Language Toggle preserving query string (?tag=React)
  collector.clear()
  await page.goto(`${PREVIEW_URL}/projects?tag=React`, { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: /تغییر زبان به انگلیسی/ }).click()
  await page.waitForFunction(
    () => window.location.pathname === '/en/projects' && document.documentElement.lang === 'en',
  )
  assert.equal(new URL(page.url()).search, '?tag=React')
  const switchedCanonical = await page.locator('link[rel="canonical"]').getAttribute('href')
  assert.equal(switchedCanonical, `${SITE_ORIGIN}/en/projects`)
  await page.getByRole('button', { name: /Switch language to Persian/ }).click()
  await page.waitForFunction(
    () => window.location.pathname === '/projects' && document.documentElement.lang === 'fa',
  )
  assert.equal(new URL(page.url()).search, '?tag=React')
  collector.assertClean('language switcher')

  // 3. Theme toggle + persistence on reload
  collector.clear()
  await page.goto(`${PREVIEW_URL}/`, { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: /تغییر به تم روشن/ }).click()
  await page.waitForFunction(() => !document.documentElement.classList.contains('dark'))
  await page.reload({ waitUntil: 'networkidle' })
  const isLightAfterReload = await page.evaluate(
    () =>
      !document.documentElement.classList.contains('dark') &&
      window.localStorage.getItem('prism4-theme') === 'light',
  )
  assert.equal(isLightAfterReload, true, 'Light theme did not persist across reload')
  collector.assertClean('theme toggle + reload')

  // 4. Lazy CodePlayground interactive execution on article page
  collector.clear()
  await page.goto(`${PREVIEW_URL}/en/blog/impossible-states`, { waitUntil: 'networkidle' })
  const runBtn = page.getByRole('button', { name: 'Run Code' }).first()
  await runBtn.waitFor({ state: 'visible', timeout: 10000 })
  await runBtn.click()
  const clearOutputBtn = page.getByRole('button', { name: 'Clear Output' }).first()
  await page.waitForFunction(
    () => {
      const live = document.querySelector('[aria-live="polite"]')
      const text = live?.textContent ?? ''
      return text.length > 0 && !text.includes('Edit the snippet') && !text.includes('Executing')
    },
    null,
    { timeout: 10000 },
  )
  assert.equal(await clearOutputBtn.isEnabled(), true)
  collector.assertClean('lazy CodePlayground execution')

  // 5. Blog pagination and search submit on /en/blog
  collector.clear()
  await page.goto(`${PREVIEW_URL}/en/blog`, { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'Page 2' }).click()
  await page.waitForFunction(() => document.querySelectorAll('main article').length === 3)
  await page.getByRole('button', { name: 'Page 1' }).click()
  await page.waitForFunction(() => document.querySelectorAll('main article').length === 6)
  await page.getByPlaceholder('Search titles, topics, or authors…').fill('Lighthouse')
  await page.getByRole('button', { name: 'Search' }).click()
  await page.waitForFunction(() => document.querySelectorAll('main article').length === 1)
  collector.assertClean('blog pagination and search')

  // 6. Contact form accessible validation
  collector.clear()
  await page.goto(`${PREVIEW_URL}/en`, { waitUntil: 'networkidle' })
  await page.locator('#contact button[type="submit"]').click()
  await page.locator('#name-error').waitFor({ state: 'visible' })
  assert.equal(await page.locator('#name').getAttribute('aria-invalid'), 'true')
  assert.ok((await page.locator('#contact [id$="-error"]').count()) >= 1)
  collector.assertClean('contact form validation')

  await desktopCtx.close()

  // 7. Mobile viewport checks (390x844)
  const mobileCtx = await browser.newContext({ viewport: { width: 390, height: 844 } })
  const mobilePage = await mobileCtx.newPage()
  const mobileCollector = attachErrorCollector(mobilePage)

  for (const route of ['/', '/en', '/projects', '/en/blog', '/en/team/armin-panahi']) {
    mobileCollector.clear()
    await mobilePage.goto(`${PREVIEW_URL}${route}`, { waitUntil: 'networkidle' })
    await assertNoHorizontalOverflow(mobilePage, `mobile ${route}`)
    mobileCollector.assertClean(`mobile ${route}`)
  }

  await mobileCtx.close()
  console.log('E2E browser suite passed across desktop (1366x768) and mobile (390x844).')
} finally {
  if (browser) await browser.close()
  previewProc.kill('SIGTERM')
}
