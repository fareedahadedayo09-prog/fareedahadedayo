/**
 * Server entry used ONLY at build time by scripts/prerender.js.
 *
 * Renders each route to a static HTML string with react-dom/server — no
 * browser/puppeteer needed, which keeps the prerender step lightweight and
 * reliable in Vercel's build environment. The client bundle (src/main.tsx)
 * is untouched; it hydrates the prerendered markup in the browser.
 */
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { AppRoutes } from './App'
import { getRouteMeta, ROUTES, routeUrl, siteUrl } from './data/seo'

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>,
  )
}

export { getRouteMeta, ROUTES, routeUrl, siteUrl }
