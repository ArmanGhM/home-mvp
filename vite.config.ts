import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { imagetools } from 'vite-imagetools'
import type { HtmlTagDescriptor, Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

/**
 * Production-only <head> work:
 *  - preloads the two font files the first paint needs (Persian + Latin), so text
 *    never waits for CSS → font discovery;
 *  - when VITE_SITE_URL is set, adds canonical, og:url, an absolute og:image and the
 *    Organization JSON-LD (they need the real origin, so they are omitted otherwise).
 */
function prism4Head(): Plugin {
  const siteUrl = (process.env.VITE_SITE_URL ?? '').replace(/\/$/, '')
  return {
    name: 'prism4-head',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const tags: HtmlTagDescriptor[] = []
        for (const file of Object.keys(ctx.bundle ?? {})) {
          if (/(vazirmatn-arabic|geist-latin)-wght-normal-.*\.woff2$/.test(file)) {
            tags.push({
              tag: 'link',
              attrs: { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: '', href: `/${file}` },
              injectTo: 'head-prepend',
            })
          }
        }
        if (siteUrl) {
          tags.push(
            { tag: 'link', attrs: { rel: 'canonical', href: `${siteUrl}/` }, injectTo: 'head' },
            { tag: 'meta', attrs: { property: 'og:url', content: `${siteUrl}/` }, injectTo: 'head' },
            { tag: 'meta', attrs: { property: 'og:image', content: `${siteUrl}/og-image.png` }, injectTo: 'head' },
            { tag: 'meta', attrs: { name: 'twitter:image', content: `${siteUrl}/og-image.png` }, injectTo: 'head' },
            {
              tag: 'script',
              attrs: { type: 'application/ld+json' },
              children: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'Organization',
                name: 'PRISM4',
                url: `${siteUrl}/`,
                logo: `${siteUrl}/favicon.svg`,
                email: 'hello@prism4.dev',
                address: { '@type': 'PostalAddress', addressLocality: 'Tehran', addressCountry: 'IR' },
              }),
              injectTo: 'head',
            },
          )
        }
        return tags
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), imagetools(), prism4Head()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    rollupOptions: {
      output: {
        // GSAP and Framer Motion are fetched lazily; keep them out of the entry chunk.
        manualChunks(id) {
          if (id.includes('node_modules/gsap')) return 'gsap'
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
})
