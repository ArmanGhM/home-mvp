import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

function escapeHtmlAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function prismGoogleVerificationPlugin(): Plugin {
  return {
    name: 'prism-google-site-verification',
    apply: 'build',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const token = process.env.GOOGLE_SITE_VERIFICATION?.trim()
        if (!token) return html
        const uncommented = html.replace(/<!--[\s\S]*?-->/g, '')
        if (/meta\s+name=["']google-site-verification["']/i.test(uncommented)) {
          return html
        }
        return html.replace(
          /<!-- google-site-verification:start -->[\s\S]*?<!-- google-site-verification:end -->/,
          `<!-- google-site-verification:start -->\n    <meta name="google-site-verification" content="${escapeHtmlAttr(token)}" />\n    <!-- google-site-verification:end -->`,
        )
      },
    },
  }
}

function prismPreloadPlugin(): Plugin {
  return {
    name: 'prism-critical-preloads',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const bundle = ctx.bundle
        if (!bundle) return html

        const tags: string[] = []
        for (const fileName of Object.keys(bundle)) {
          if (/assets\/geist-latin-wght-normal-.*\.woff2$/.test(fileName)) {
            tags.push(
              `<link rel="preload" as="font" type="font/woff2" href="/${fileName}" crossorigin />`,
            )
          }
        }

        if (tags.length === 0) return html
        return html.replace('</head>', `    ${tags.join('\n    ')}\n  </head>`)
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), prismGoogleVerificationPlugin(), prismPreloadPlugin()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  build: {
    manifest: true,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-runtime',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 30,
            },
            {
              name: 'router',
              test: /node_modules[\\/](react-router|react-router-dom)[\\/]/,
              priority: 20,
            },
            {
              name: 'motion',
              test: /node_modules[\\/](motion|framer-motion)[\\/]/,
              priority: 15,
            },
            {
              name: 'icons',
              test: /node_modules[\\/]lucide-react[\\/]/,
              priority: 12,
            },
            {
              name: 'blog-content',
              test: /src[\\/]shared[\\/]data[\\/]blog[\\/]/,
              priority: 10,
            },
            {
              name: 'project-dossiers',
              test: /src[\\/]shared[\\/]data[\\/]project-details/,
              priority: 10,
            },
          ],
        },
      },
    },
  },
})
