/**
 * Build-time prerendering — the last step of `npm run build`.
 *
 * 1. Renders every route in ROUTES (src/data/seo.ts) using the SSR bundle
 *    dist-ssr/entry-server.js (react-dom/server, no browser needed) and
 *    writes static HTML into dist/:
 *        /            -> dist/index.html
 *        /projects/x  -> dist/projects/x/index.html
 *    Vercel serves real files BEFORE applying the SPA catch-all rewrite in
 *    vercel.json, so crawlers receive full HTML at every clean URL and
 *    robots.txt / llms.txt / sitemap.xml are served as real files.
 * 2. Injects per-route <title>, meta description, canonical, og:* and
 *    twitter:* tags into the <head> of each prerendered page.
 * 3. Writes dist/sitemap.xml from the same ROUTES list (single source of truth).
 * 4. Self-checks every emitted file (non-empty body, expected content hint,
 *    correct title/canonical/description/og:url) and exits non-zero on failure,
 *    so a broken prerender can never ship silently.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const distDir = join(root, 'dist')

const { render, getRouteMeta, ROUTES, routeUrl, siteUrl } = await import(
  join(root, 'dist-ssr', 'entry-server.js')
)

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escapeAttr = (s) => escapeHtml(s).replace(/"/g, '&quot;')

function replaceOnce(html, regex, replacement, label) {
  if (!regex.test(html)) throw new Error(`prerender: pattern not found in dist/index.html template: ${label}`)
  // Function form so `$` sequences in replacement text are never interpreted.
  return html.replace(regex, () => replacement)
}

const template = readFileSync(join(distDir, 'index.html'), 'utf8')

function buildPage(route) {
  const meta = getRouteMeta(route)
  const url = routeUrl(route)
  const body = render(route)

  let html = replaceOnce(template, /<div id="root"><\/div>/, `<div id="root">${body}</div>`, '#root div')
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${escapeHtml(meta.title)}</title>`, '<title>')
  html = replaceOnce(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    'meta description',
  )
  html = replaceOnce(
    html,
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${escapeAttr(url)}" />`,
    'canonical',
  )
  html = replaceOnce(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    'og:title',
  )
  html = replaceOnce(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    'og:description',
  )
  html = replaceOnce(
    html,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeAttr(url)}" />`,
    'og:url',
  )
  html = replaceOnce(
    html,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    'twitter:title',
  )
  html = replaceOnce(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
    'twitter:description',
  )
  return { html, meta, url }
}

function bodyText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

let failures = 0
const results = []

for (const route of ROUTES) {
  const { html, meta, url } = buildPage(route)
  const outFile = route === '/' ? join(distDir, 'index.html') : join(distDir, route, 'index.html')
  mkdirSync(dirname(outFile), { recursive: true })
  writeFileSync(outFile, html)

  const written = readFileSync(outFile, 'utf8')
  const text = bodyText(written)
  const checks = {
    'body non-empty (>500 text chars)': text.length > 500,
    'content hint present': text.includes(meta.contentHint),
    'title correct': written.includes(`<title>${escapeHtml(meta.title)}</title>`),
    'canonical correct': written.includes(`rel="canonical" href="${escapeAttr(url)}"`),
    'description correct': written.includes(`name="description" content="${escapeAttr(meta.description)}"`),
    'og:url correct': written.includes(`property="og:url" content="${escapeAttr(url)}"`),
    'root populated': written.includes('<div id="root">') && !written.includes('<div id="root"></div>'),
  }
  const failed = Object.entries(checks).filter(([, ok]) => !ok).map(([k]) => k)
  if (failed.length) failures++
  results.push({
    route,
    file: outFile.slice(root.length).replace(/^\//, ''),
    bytes: written.length,
    textChars: text.length,
    title: meta.title,
    ok: failed.length === 0,
    failed,
  })
  if (failed.length) console.error(`  FAIL ${route}: ${failed.join('; ')}`)
}

for (const f of ['robots.txt', 'llms.txt']) {
  if (!existsSync(join(distDir, f))) {
    failures++
    console.error(`  FAIL missing dist/${f} — add public/${f}`)
  }
}

// sitemap.xml generated from the same ROUTES list.
const today = new Date().toISOString().slice(0, 10)
const priorityFor = (r) => (r === '/' ? '1.0' : r === '/projects' ? '0.9' : r.startsWith('/projects/') ? '0.8' : '0.5')
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...ROUTES.map(
    (r) =>
      `  <url><loc>${siteUrl}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>${priorityFor(r)}</priority></url>`,
  ),
  '</urlset>',
  '',
].join('\n')
writeFileSync(join(distDir, 'sitemap.xml'), sitemap)

console.log(`\nPrerendered ${ROUTES.length} routes into dist/:`)
for (const r of results) {
  console.log(
    `${r.ok ? 'OK  ' : 'FAIL'} ${r.route.padEnd(44)} ${String(r.bytes).padStart(7)} B  ${String(r.textChars).padStart(6)} chars text  ->  ${r.file}`,
  )
  console.log(`      title: ${r.title}`)
}
console.log(`Wrote dist/sitemap.xml (${ROUTES.length} URLs, lastmod ${today})`)

if (failures) {
  console.error(`\nprerender: ${failures} route/file check(s) FAILED — build should not ship`)
  process.exit(1)
}
console.log('\nprerender: all route self-checks passed')
