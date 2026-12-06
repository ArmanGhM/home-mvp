export type Theme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'prism4-theme'
/** Dark is the default; light only when the OS explicitly asks for it (matches the inline script in index.html). */
const LIGHT_QUERY = '(prefers-color-scheme: light)'
const THEME_COLOR: Record<Theme, string> = { dark: '#050505', light: '#f7f7f8' }

export function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark'
}

export function readStoredTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY)
    return isTheme(value) ? value : null
  } catch {
    return null
  }
}

export function persistTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    /* storage unavailable (private mode, quota): the preference just won't persist */
  }
}

export function getSystemTheme(): Theme {
  return window.matchMedia(LIGHT_QUERY).matches ? 'light' : 'dark'
}

export function applyTheme(theme: Theme): void {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme])
}

export const SYSTEM_THEME_QUERY = LIGHT_QUERY
