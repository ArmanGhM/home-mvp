import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createAppRouter } from './app/router/router'
import { extractLocaleFromPathname } from './shared/seo/localePath'

async function bootstrap() {
  const rootEl = document.getElementById('root')
  if (!rootEl) return

  const router = await createAppRouter(window.location.pathname)
  const appTree = (
    <StrictMode>
      <App router={router} />
    </StrictMode>
  )

  const expectedLocale = extractLocaleFromPathname(window.location.pathname)
  const rawPath = window.location.pathname
  const normalizedPath = rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '') || '/'
  const prerenderedRoute = document.documentElement.dataset.route
  const hasPrerenderedDom = rootEl.hasChildNodes()
  const matchesPrerenderedLocale = document.documentElement.lang === expectedLocale
  const matchesPrerenderedRoute = !prerenderedRoute || prerenderedRoute === normalizedPath
  const matchesPrerenderedSearch = window.location.search === ''

  if (hasPrerenderedDom && matchesPrerenderedLocale && matchesPrerenderedRoute && matchesPrerenderedSearch) {
    hydrateRoot(rootEl, appTree)
  } else {
    createRoot(rootEl).render(appTree)
  }
}

void bootstrap()
