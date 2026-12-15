import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8')
const SITE_URL = 'https://fareedahadedayo.vercel.app'

const appSrc = read('../src/App.tsx')
const seoSrc = read('../src/data/seo.ts')
const projectsSrc = read('../src/data/projects.ts')
const indexHtml = read('../index.html')
const pkg = JSON.parse(read('../package.json'))

// Deployment-style hostnames (fareedahadedayo-<hash>.vercel.app) are behind
// Vercel SSO and must never be referenced by shipped files — only the public
// apex domain fareedahadedayo.vercel.app may appear.
const DEPLOYMENT_HOST = /fareedahadedayo-[a-z0-9-]+\.vercel\.app/i

test('every router route is covered by ROUTES in seo.ts', () => {
  const paths = [...appSrc.matchAll(/path="([^"]+)"/g)].map((m) => m[1]).filter((p) => p !== '*')
  const slugs = [...projectsSrc.matchAll(/slug: '([^']+)'/g)].map((m) => m[1])
  assert.ok(slugs.length > 0, 'expected project slugs in projects.ts')

  // Static entries listed literally in the ROUTES array.
  const routesBlock = seoSrc.match(/export const ROUTES[^=]*= \[([\s\S]*?)\]/)[1]
  const staticEntries = [...routesBlock.matchAll(/'(\/[^']*)'/g)].map((m) => m[1])
  assert.ok(staticEntries.includes('/'), 'ROUTES must include /')

  for (const p of paths) {
    if (p === 'index') continue // index route renders at '/'
    if (p.includes(':slug')) {
      // /projects/:slug is expanded from the project slugs.
      assert.ok(routesBlock.includes('projects.map'), 'ROUTES must spread projects.map for /projects/:slug')
      for (const s of slugs) assert.ok(s.length > 0)
      continue
    }
    const route = '/' + p.replace(/^\//, '')
    // A literal project route (e.g. projects/glowlab-lifecycle) is covered by
    // the projects.map spread when its slug exists in projects.ts.
    if (p.startsWith('projects/') && slugs.includes(p.slice('projects/'.length))) continue
    assert.ok(
      staticEntries.includes(route),
      `ROUTES in src/data/seo.ts is missing static route "${route}" (from App.tsx path="${p}")`,
    )
  }
})

test('seo.ts uses only the public apex domain and exposes route metadata', () => {
  assert.ok(seoSrc.includes(`export const siteUrl = '${SITE_URL}'`))
  assert.ok(seoSrc.includes('export function getRouteMeta'))
  assert.ok(seoSrc.includes('export const ROUTES'))
  assert.doesNotMatch(seoSrc, DEPLOYMENT_HOST)
})

test('robots.txt allows all crawlers (incl. AI bots) and points at the sitemap', () => {
  const robots = read('../public/robots.txt')
  assert.match(robots, /User-agent: \*/)
  assert.match(robots, /Allow: \//)
  assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`))
  for (const bot of [
    'ClaudeBot',
    'Claude-SearchBot',
    'Claude-User',
    'Claude-Agent',
    'GPTBot',
    'Google-Extended',
    'PerplexityBot',
    'CCBot',
    'Applebot-Extended',
  ]) {
    assert.ok(robots.includes(`User-agent: ${bot}`), `robots.txt should explicitly allow ${bot}`)
  }
  assert.doesNotMatch(robots, DEPLOYMENT_HOST)
})

test('llms.txt exists, lists the site pages, public domain only', () => {
  const llms = read('../public/llms.txt')
  assert.ok(llms.includes(SITE_URL))
  assert.ok(llms.includes('/projects'))
  assert.ok(llms.includes('/simulators'))
  assert.doesNotMatch(llms, DEPLOYMENT_HOST)
})

test('index.html head has canonical + og:url on the public domain only', () => {
  // Source template keeps the relative canonical; scripts/prerender.js rewrites
  // it to the absolute per-route URL in every emitted dist page.
  assert.ok(indexHtml.includes('<link rel="canonical" href="/" />'))
  assert.ok(indexHtml.includes(`property="og:url" content="${SITE_URL}/"`))
  assert.doesNotMatch(indexHtml, DEPLOYMENT_HOST)
})

test('build pipeline runs the SSR build and prerender script', () => {
  assert.ok(pkg.scripts.build.includes('vite build --ssr'), 'build must create the SSR bundle')
  assert.ok(pkg.scripts.build.includes('scripts/prerender.js'), 'build must run prerender.js last')
  assert.ok(pkg.scripts.prerender === 'node scripts/prerender.js')
})

test('prerender script emits sitemap.xml and self-checks every route', () => {
  const s = read('../scripts/prerender.js')
  assert.ok(s.includes('sitemap.xml'))
  assert.ok(s.includes('ROUTES'))
  assert.ok(s.includes('process.exit(1)'), 'prerender must fail the build on failed checks')
})

test('entry-server and PageMeta exist and App exports AppRoutes for SSR', () => {
  assert.ok(appSrc.includes('export function AppRoutes'), 'App.tsx must export AppRoutes')
  assert.ok(read('../src/entry-server.tsx').includes('StaticRouter'))
  assert.ok(read('../src/components/PageMeta.tsx').includes('getRouteMeta'))
  assert.ok(read('../src/main.tsx').includes('hydrateRoot'), 'client entry should hydrate prerendered HTML')
})
