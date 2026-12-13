import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { test } from 'node:test'
import { validateArticles } from '../src/shared/data/validate-articles.ts'
import { readPreference, writePreference } from '../src/shared/layouts/preferences.ts'

const article = { slug: 'example', authorId: 'author', publishedAt: '2024-02-29' }
const members = [{ id: 'author' }]

test('valid articles and an empty collection pass', () => {
  assert.deepEqual(validateArticles([article], members), [])
  assert.deepEqual(validateArticles([], members), [])
})
test('rejects duplicate or blank slugs and missing authors', () => {
  assert.match(validateArticles([article, article], members).join(), /Duplicate/)
  assert.match(
    validateArticles([{ ...article, slug: ' ' }], members).join(),
    /Invalid article slug/,
  )
  assert.match(validateArticles([article], []).join(), /Unknown author/)
})
test('rejects malformed dates and calendar rollover', () => {
  for (const publishedAt of [
    'invalid',
    '2023-02-29',
    '2024-02-30',
    '2024-13-01',
    '2024-01-01T00:00:00Z',
  ]) {
    assert.match(
      validateArticles([{ ...article, publishedAt }], members).join(),
      /Invalid publication date/,
    )
  }
})
test('preferences tolerate unavailable storage and failed writes', () => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  try {
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      get() {
        throw new Error('Blocked')
      },
    })
    assert.equal(readPreference('theme'), null)
    assert.doesNotThrow(() => writePreference('theme', 'light'))
    const values = new Map()
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      value: {
        getItem: (key) => values.get(key) ?? null,
        setItem: (key, value) => values.set(key, value),
      },
    })
    writePreference('theme', 'light')
    assert.equal(readPreference('theme'), 'light')
    globalThis.localStorage.setItem = () => {
      throw new Error('Quota exceeded')
    }
    assert.doesNotThrow(() => writePreference('theme', 'dark'))
  } finally {
    if (descriptor) Object.defineProperty(globalThis, 'localStorage', descriptor)
    else delete globalThis.localStorage
  }
})

test('rejects complete dot segments but allows dots inside slugs', () => {
  for (const slug of ['.', '..']) {
    assert.match(validateArticles([{ ...article, slug }], members).join(), /Invalid article slug/)
  }
  for (const slug of ['react.js', 'release..notes']) {
    assert.deepEqual(validateArticles([{ ...article, slug }], members), [])
  }
})

test('index.html keeps Google verification slot outside seo:head markers and article OG PNGs exist', () => {
  const indexHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8')
  const gStart = indexHtml.indexOf('<!-- google-site-verification:start -->')
  const gEnd = indexHtml.indexOf('<!-- google-site-verification:end -->')
  const seoStart = indexHtml.indexOf('<!-- seo:head:start -->')
  const seoEnd = indexHtml.indexOf('<!-- seo:head:end -->')
  assert.ok(gStart > -1 && gEnd > gStart && seoStart > gEnd && seoEnd > seoStart)
  const uncommented = indexHtml.replace(/<!--[\s\S]*?-->/g, '')
  assert.equal(/google-site-verification/i.test(uncommented), false)

  const ogDir = path.resolve(process.cwd(), 'public', 'og', 'articles')
  const pngs = fs.readdirSync(ogDir).filter((file) => file.endsWith('.png'))
  assert.equal(pngs.length, 9)
})
