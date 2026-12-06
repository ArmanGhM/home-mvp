import '@fontsource-variable/geist'
import '@fontsource-variable/vazirmatn'
import { StrictMode, startTransition } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app/App'
import './shared/styles/index.css'

// The first render is a transition, so React renders it in small time slices and yields to the
// browser between them (a default-priority root.render() would be one long synchronous task).
startTransition(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
