import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './styles/globals.css'

const container = document.getElementById('root')

if (!container) {
  throw new Error('Root element #root is missing from index.html')
}

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Prerendered pages (scripts/prerender.js) ship real HTML inside #root;
// hydrate it so crawlers' markup is kept and effects run exactly once.
// Fall back to a plain client render when there is nothing to hydrate.
if (container.innerHTML.trim()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
