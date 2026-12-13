import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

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
          if (/assets\/arman-gholamali-.*\.webp$/.test(fileName)) {
            tags.push(`<link rel="preload" as="image" href="/${fileName}" fetchpriority="high" />`)
          } else if (
            /assets\/(armin-panahi|sam-ghorbani|amirhossein-feizi)-.*\.webp$/.test(fileName)
          ) {
            tags.push(`<link rel="prefetch" as="image" href="/${fileName}" />`)
          } else if (/assets\/geist-latin-wght-normal-.*\.woff2$/.test(fileName)) {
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
  plugins: [react(), tailwindcss(), prismPreloadPlugin()],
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
