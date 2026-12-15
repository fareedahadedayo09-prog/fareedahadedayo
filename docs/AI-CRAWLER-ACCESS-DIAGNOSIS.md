# AI-crawler & search-engine access diagnosis — fareedahadedayo.vercel.app

**Date:** 2026-12-15 · **Scope:** technical accessibility for AI assistants (Claude/GPT/etc.), search crawlers, recruiters. No design or copy changes proposed.
**Tested target:** `https://fareedahadedayo.vercel.app` (the current production deployment, READY/PROMOTED, built from commit `7fe8f86` on `main` — the same source as this repo, verified via the Vercel API). Deployment IDs/hostnames are intentionally not recorded here.

---

## 1. Executive summary — the exact reason

**AI assistants cannot read this site because the site ships an empty HTML shell and renders 100% of its content with client-side JavaScript.** A crawler that fetches raw HTML — which is what AI browsing/crawler bots (ClaudeBot, GPTBot, etc.) and most non-JS tooling do — receives a page whose `<body>` contains **zero characters of text** (only `<div id="root"></div>`). The site is a pure Vite + React SPA (`src/main.tsx` does `createRoot(...).render(<App/>)` into that empty div), there is no server-side rendering and no build-time prerendering.

Everything else found is a secondary discoverability problem on top of that:

- **No `robots.txt`, no `sitemap.xml`, no `llms.txt` exist** — and the SPA catch-all rewrite in `vercel.json` masks this by returning `200 text/html` (the app shell) for those URLs instead of a real file or a 404.
- **Every URL serves the identical `<head>`**, including `<link rel="canonical" href="/" />` — so every project page tells crawlers "I am a duplicate of the homepage." There is no per-route `title`/`description`/OG management anywhere in `src/`.
- **The URL `/audit` does not exist anymore** (routes removed in the December 2026 redesign — see `docs/PORTFOLIO_MAINTENANCE.md` §2). It returns the app's client-rendered "This page does not exist" page inside a `200` response.
- **No blocking layer exists:** no Cloudflare, no Vercel Firewall perimeter (`perimeters: []`), no password protection, no `headers` in `vercel.json`, `robots` meta is `index, follow`. The public alias `fareedahadedayo.vercel.app` is anonymously accessible. (Note: raw *deployment* hostnames like `fareedahadedayo-g1xwuvlzn-....vercel.app` **are** behind Vercel SSO login — `ssoProtection: all_except_custom_domains` — verified: they return "Protected Deployment – Vercel". Don't share those URLs with bots; the `fareedahadedayo.vercel.app` alias is public.)

---

## 2. Test results (your 10 questions)

| # | Question | Answer | Evidence |
|---|----------|--------|----------|
| 1 | Can you access the website directly? | **Yes.** `fareedahadedayo.vercel.app` is publicly reachable, no auth wall on the public alias. | Fetched `/`, `/projects`, `/projects/order-confirmation-risk-check` successfully, anonymously. |
| 2 | Can you retrieve its HTML and read actual page content? | **Only with a JS-executing fetcher.** Raw HTML contains no body text. | Local `npm run build` of the deployed commit produces `dist/index.html` (2.72 kB) whose body is exactly `<div id="root"></div>` — **0 characters of visible text** (measured programmatically). A JS-rendering fetch returns full content; a raw-HTML fetch returns a blank page with only `<title>`/meta. |
| 3 | Is it rendered primarily via client-side JS? | **Yes — 100%.** No SSR, no prerender. | `index.html` body = empty root div; `src/main.tsx` = `createRoot(container).render(<App/>)`. Routing is `BrowserRouter` (`src/App.tsx`). |
| 4 | Vercel deployment / routing / redirects / status codes / SSR issues? | **Yes, two issues.** (a) `vercel.json` rewrite `{"source":"/(.*)","destination":"/index.html"}` makes **every** path return `200 text/html` with the shell — including `/audit`, `/robots.txt`, `/sitemap.xml`, missing assets. Verified: all of those render the app's NotFound page. No real 404s, no redirects configured, no SSR. (b) Production deploy is healthy (`readyState: READY, PROMOTED`) — the deployment itself is fine. | `vercel.json`; fetches of `/audit`, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/nope-missing-asset.js` all returned the SPA "This page does not exist" page. Vercel API: production target `READY/PROMOTED` at commit `7fe8f86`. |
| 5 | Does robots.txt block AI crawlers? | **There is no robots.txt** — but its absence is hidden: `/robots.txt` returns `200` HTML (the SPA shell), which crawlers treat as an invalid/unusable robots file. Nothing actively blocks, but nothing guides either (no sitemap directive). | `public/` contains only images/favicon — no `robots.txt`. Fetch of `/robots.txt` returned the app's 404-page content, not a robots file. |
| 6 | Cloudflare / bot protection / security headers / access controls? | **None on the public URL.** No Cloudflare (domain is served directly by Vercel's edge). Vercel Firewall: `perimeters: []` (none). No password protection. No `headers` block in `vercel.json`, no `public/_headers` → no CSP, no `X-Robots-Tag` restrictions. **Exception:** Vercel SSO deployment protection (`ssoProtection: all_except_custom_domains`) walls the raw deployment hostnames — verified `fareedahadedayo-g1xwuvlzn-…vercel.app` and the git-branch alias return a "Log in to Vercel" page. The public `fareedahadedayo.vercel.app` alias is **not** affected. | Vercel API `get_project`; fetches of deployment hostname → "Protected Deployment – Vercel"; `vercel.json` has no `headers`; `find . -name _headers` → none. |
| 7 | Can search engines index the site? | **Effectively no / very poorly.** A web search for `site:fareedahadedayo.vercel.app` returns **zero pages** — only the GitHub repo shows up. Causes: no sitemap, CSR-only content, and `canonical="/"` on every route (all pages declare themselves duplicates of the home page). | `web_search("site:fareedahadedayo.vercel.app")` → no results; `index.html` has `<link rel="canonical" href="/" />` served for every URL; no `sitemap.xml`. |
| 8 | Are project pages accessible without JS? | **No.** `/projects/:slug` etc. are all the same empty shell until JS runs; the content lives in `src/data/projects.ts` etc. and is injected at runtime. A JS-rendering fetch of `/projects/order-confirmation-risk-check` shows full case-study content — proving the content exists but is JS-only. | Same `dist/index.html` served for all routes (rewrite); JS-rendered fetch of a case-study URL returns the full text. |
| 9 | Missing metadata / sitemap / discoverability? | **Yes:** no `sitemap.xml`, no `robots.txt`, no `llms.txt`; single static `<head>` for all routes (same title/description/OG everywhere); static `canonical="/"` on every page; no runtime per-route meta updates (`grep document.title src/` → none). OG image/favicon do exist and are valid (tested by `tests/social-preview.test.js`). | `public/` listing; `index.html`; grep results in this repo. |
| 10 | Anything preventing AI tools from extracting meaningful content? | **Yes — the combination of (a) empty raw HTML (CSR-only), (b) no robots.txt/sitemap/llms.txt, (c) `canonical="/"` everywhere, (d) no per-page titles.** An AI crawler gets a blank page with a generic title, and search engines get no per-page metadata or sitemap. | All of the above. |

Additional finding: **`/audit` is a dead URL.** `docs/PORTFOLIO_MAINTENANCE.md` §2: "The redesign removed the `/audit` routes… do not re-add them without a route in `src/App.tsx`." There is no `audit` route in `src/App.tsx`. Anyone (or any AI tool) given `https://fareedahadedayo.vercel.app/audit` gets the NotFound page inside an HTTP 200 shell.

---

## 3. Root causes and the files responsible

| Rank | Root cause | Responsible file(s) |
|------|-----------|---------------------|
| **1** | Pure client-side rendering: raw HTML body is empty; no SSR/prerender | `index.html` (`<div id="root"></div>`), `src/main.tsx` (`createRoot().render`), `vite.config.ts` (no prerender plugin), `package.json` (no prerender/SSR tooling) |
| **2** | Catch-all SPA rewrite masks missing files and real 404s: `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/audit` all return `200` HTML | `vercel.json` → `"rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]` |
| **3** | No `robots.txt`, no `sitemap.xml`, no `llms.txt` | `public/` (none of these files exist) |
| **4** | Static `<link rel="canonical" href="/" />` + identical `<head>` on every route; no per-route title/description/OG/canonical | `index.html` (canonical + meta block), absence of any meta-management code in `src/` (no `document.title`/meta injection anywhere) |
| **5** | `/audit` URL no longer exists (removed in redesign) | `src/App.tsx` (no audit route), `docs/PORTFOLIO_MAINTENANCE.md` §2 |
| **6** | Vercel SSO deployment protection on raw deployment URLs (not on the public alias) — a trap only if deployment URLs are shared | Vercel project setting `ssoProtection: { deploymentType: "all_except_custom_domains" }` |

Not problems (ruled out): Vercel deployment health (READY/PROMOTED), redirects, Cloudflare, Vercel Firewall/bot protection (`perimeters: []`), security headers (none set, none blocking), password protection (off), `robots` meta tag (`index, follow` — fine), OG image validity (tested).

---

## 4. Recommended fixes, ranked by importance

All fixes preserve the existing design and behavior in a browser. Nothing below changes visuals.

### Fix 1 (P0) — Ship real HTML per route: build-time prerendering (kills root cause #1)
The site's content is entirely data-driven (`src/data/*.ts`), so static prerendering is cheap and reliable. Add `vite-plugin-prerender`:

```bash
npm install -D vite-plugin-prerender puppeteer
```

`vite.config.ts`:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { prerender } from 'vite-plugin-prerender'

const ROUTES = [
  '/',
  '/projects',
  '/projects/order-confirmation-risk-check',
  '/projects/returns-refunds-handler',
  '/projects/lead-qualification',
  '/projects/skincare-retailer-lead-generation',
  '/projects/glowlab-lifecycle',
  '/projects/backup-verification-workflow',
  '/tools',
  '/simulators',
  '/calculator',
]

export default defineConfig({
  plugins: [
    react(),
    prerender({
      routes: ROUTES,
      renderTarget: '#root',
      // Inject per-route <title>/meta/canonical into the prerendered HTML:
      postProcess: (ctx) => {
        const meta = routeMeta(ctx.route) // see Fix 3 — map route → {title, description}
        if (meta) {
          ctx.html = ctx.html
            .replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`)
            .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="https://fareedahadedayo.vercel.app${ctx.route}" />`)
        }
        return ctx
      },
    }),
  ],
  base: '/',
  build: { outDir: 'dist', assetsDir: 'assets', target: 'es2020', cssCodeSplit: true, chunkSizeWarningLimit: 900 },
  server: { host: '0.0.0.0', port: 5173, allowedHosts: true },
  preview: { host: '0.0.0.0', port: 4173, allowedHosts: true },
})
```

Keep the existing catch-all rewrite in `vercel.json` as a fallback — Vercel serves real files first, so prerendered `dist/projects/foo/index.html` is served directly at `/projects/foo` with full HTML, and the rewrite only catches anything not prerendered. (If the Puppeteer/Chromium download is a problem in the Vercel build, the lighter alternative is a small `vite build --ssr` step that renders each route with `react-dom/server` + `StaticRouter` and writes `dist/<route>/index.html` — no browser needed; happy to implement either.)

### Fix 2 (P0) — Add `public/robots.txt`
Vercel serves files in `public/` (copied to `dist/`) **before** applying rewrites, so this immediately becomes a real `robots.txt` at `https://fareedahadedayo.vercel.app/robots.txt`:

```
User-agent: *
Allow: /
Disallow: /assets/

# AI assistant crawlers — explicitly welcome
User-agent: GPTBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: CCBot
Allow: /
User-agent: Applebot-Extended
Allow: /

Sitemap: https://fareedahadedayo.vercel.app/sitemap.xml
```

### Fix 3 (P0) — Add `public/sitemap.xml` (all 11 routes)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://fareedahadedayo.vercel.app/</loc><lastmod>2026-12-15</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>
  <url><loc>https://fareedahadedayo.vercel.app/projects</loc><lastmod>2026-12-15</lastmod><priority>0.9</priority></url>
  <url><loc>https://fareedahadedayo.vercel.app/projects/order-confirmation-risk-check</loc><lastmod>2026-12-15</lastmod><priority>0.8</priority></url>
  <url><loc>https://fareedahadedayo.vercel.app/projects/returns-refunds-handler</loc><lastmod>2026-12-15</lastmod><priority>0.8</priority></url>
  <url><loc>https://fareedahadedayo.vercel.app/projects/lead-qualification</loc><lastmod>2026-12-15</lastmod><priority>0.8</priority></url>
  <url><loc>https://fareedahadedayo.vercel.app/projects/skincare-retailer-lead-generation</loc><lastmod>2026-12-15</lastmod><priority>0.8</priority></url>
  <url><loc>https://fareedahadedayo.vercel.app/projects/glowlab-lifecycle</loc><lastmod>2026-12-15</lastmod><priority>0.8</priority></url>
  <url><loc>https://fareedahadedayo.vercel.app/projects/backup-verification-workflow</loc><lastmod>2026-12-15</lastmod><priority>0.8</priority></url>
  <url><loc>https://fareedahadedayo.vercel.app/tools</loc><lastmod>2026-12-15</lastmod><priority>0.5</priority></url>
  <url><loc>https://fareedahadedayo.vercel.app/simulators</loc><lastmod>2026-12-15</lastmod><priority>0.5</priority></url>
  <url><loc>https://fareedahadedayo.vercel.app/calculator</loc><lastmod>2026-12-15</lastmod><priority>0.5</priority></url>
</urlset>
```

### Fix 4 (P1) — Add `public/llms.txt` (the emerging standard AI crawlers look for)

```md
# Fareedah Adedayo — AI Automation Engineer

> I build automation for e-commerce operations — order confirmation, returns,
> lead generation and customer follow-ups, with clear rules and clear points
> where a person steps in. Law student in Abuja, Nigeria; open to remote work.

## Pages
- Home: https://fareedahadedayo.vercel.app/
- Project library: https://fareedahadedayo.vercel.app/projects
- Case studies: https://fareedahadedayo.vercel.app/projects/order-confirmation-risk-check ,
  /projects/returns-refunds-handler , /projects/lead-qualification ,
  /projects/skincare-retailer-lead-generation , /projects/glowlab-lifecycle ,
  /projects/backup-verification-workflow
- Tools: https://fareedahadedayo.vercel.app/tools
- Interactive simulators: https://fareedahadedayo.vercel.app/simulators
- ROI calculator: https://fareedahadedayo.vercel.app/calculator
- Source code: https://github.com/fareedahadedayo09-prog/fareedahadedayo
- Contact: reedahadedayo@gmail.com · https://calendly.com/reedahadedayo/30min
```

### Fix 5 (P1) — Fix per-route metadata and the wrong canonical
- Remove the static `<link rel="canonical" href="/" />` from `index.html` (it currently tells crawlers every page duplicates the home page).
- Add a tiny runtime hook (e.g. in `src/components/Layout.tsx`) that on `useLocation()` sets `document.title`, `meta[name=description]`, `og:url`, `og:title`, and `link[rel=canonical]` per route, driven by a `route → meta` map (project slugs already exist in `src/data/projects.ts`, so case-study titles/descriptions can be derived from project data).
- Mirror the same map in the prerender `postProcess` (Fix 1) so the static HTML also carries correct per-route tags.

### Fix 6 (P2) — Optional hardening in `vercel.json`
Add a `headers` block (does not affect crawlers, but good hygiene; also add `X-Robots-Tag: index, follow` explicitly if desired):

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
      ]
    }
  ]
}
```

### Fix 7 (P2) — Vercel dashboard / search-engine steps (no code)
1. **Project → Settings → Deployment Protection** is currently `all_except_custom_domains`. The public alias `fareedahadedayo.vercel.app` is unaffected (verified public). Raw deployment URLs (`…-fareedahadedayo09-prog.vercel.app`) require Vercel login — that's fine; just never share those with bots. If you want shareable preview links, switch to "Standard".
2. **Security → Bot Protection / Firewall:** `perimeters` is empty — nothing blocks any bot. Keep it that way (or explicitly allow GPTBot/ClaudeBot/Googlebot if you ever enable it).
3. **Google Search Console** (https://search.google.com/search-console): add the property `https://fareedahadedayo.vercel.app`, submit `https://fareedahadedayo.vercel.app/sitemap.xml`, and "Request indexing" for `/` and `/projects`. Do the same in **Bing Webmaster Tools**.
4. Re-test `/audit`: either delete any external links to it, or (only if you want the page back) add a route in `src/App.tsx` — per `docs/PORTFOLIO_MAINTENANCE.md` it was intentionally removed.

### Fix 8 (P3) — Proper 404 status (optional)
The catch-all rewrite means unknown paths return `200` + client-side NotFound. With prerendered routes as real files, you can optionally narrow the rewrite so only known SPA paths fall back — or simply leave it; it's cosmetic for crawlers. (Vercel rewrites always return 200; if you need real 404s for unknown routes, narrow the `source` patterns.)

---

## 5. Verification checklist (run after deploying the fixes)

```bash
# 1. Raw HTML now contains real content (no JS needed):
curl -s https://fareedahadedayo.vercel.app/ | grep -o 'I build automation[^<]*'
curl -s https://fareedahadedayo.vercel.app/projects/order-confirmation-risk-check | grep -o 'COD Order Confirmation[^<]*'

# 2. robots.txt / sitemap.xml / llms.txt are real files with correct types and 200:
curl -sI https://fareedahadedayo.vercel.app/robots.txt   # 200, text/plain
curl -sI https://fareedahadedayo.vercel.app/sitemap.xml  # 200, xml
curl -sI https://fareedahadedayo.vercel.app/llms.txt     # 200, text/plain

# 3. Per-route titles/canonical in raw HTML:
curl -s https://fareedahadedayo.vercel.app/projects | grep -o '<title>[^<]*</title>'
curl -s https://fareedahadedayo.vercel.app/projects | grep -o 'rel="canonical" href="[^"]*"'

# 4. No bot is blocked — same response for crawler user agents:
for ua in "Googlebot" "GPTBot" "ClaudeBot" "bingbot"; do
  curl -s -o /dev/null -w "%{http_code} $ua\n" -A "$ua" https://fareedahadedayo.vercel.app/
done

# 5. Search visibility (after Search Console submission; takes days):
#    Google: site:fareedahadedayo.vercel.app   → should list pages
```

---

## 6. What was tested vs. assumed

- Fetched live: `/`, `/projects`, `/projects/order-confirmation-risk-check`, `/audit`, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, a bogus asset path, the production deployment hostname, and a preview deployment hostname.
- Built the exact deployed commit locally (`npm run build`) and inspected `dist/index.html` — measured **0 chars** of body text.
- Inspected the Vercel project via API: framework `vite`, output `dist`, production `READY/PROMOTED` at `7fe8f86`, `ssoProtection=all_except_custom_domains`, `perimeters=[]`, domains = only `fareedahadedayo.vercel.app`.
- Web search for `site:fareedahadedayo.vercel.app` → no indexed pages found.
- Source inspection: `vercel.json` (rewrites only, no headers/redirects), `index.html` (empty root, static canonical `/`), `src/App.tsx` (BrowserRouter routes), `src/data/projects.ts` (6 slugs), `public/` (no robots/sitemap/llms), no runtime meta manipulation in `src/`, `docs/PORTFOLIO_MAINTENANCE.md` (`/audit` removal note).

---

## 7. Implementation status (2026-12-15, branch `arena/8e63d692-fareedahadedayo`)

Fixes 1–5 implemented. Rollback point: git tag `rollback/before-ai-crawler-fixes` (base commit `7fe8f86`). **Not deployed to production — awaiting review.**

- **Prerendering (fix 1):** lightweight, no-browser approach — `vite build --ssr src/entry-server.tsx` produces a small SSR bundle (React inlined via `ssr.noExternal` in `vite.config.ts`), then `scripts/prerender.js` renders all 11 routes with `react-dom/server` + `StaticRouter` into `dist/<route>/index.html`, injecting per-route head tags, writes `dist/sitemap.xml`, and self-checks every page (fails the build on any failure). Client entry now hydrates (`hydrateRoot`) when prerendered markup exists. No puppeteer/Chromium needed, so it is reliable in Vercel builds.
- **robots.txt (fix 2):** `public/robots.txt` — allows all, explicitly allows GPTBot/ClaudeBot/Google-Extended/PerplexityBot/CCBot/Applebot-Extended, points at the sitemap. Served as a real file because Vercel checks the filesystem before rewrites.
- **sitemap.xml (fix 3):** generated into `dist/sitemap.xml` from the same `ROUTES` list (single source of truth), 11 URLs.
- **llms.txt (fix 4):** `public/llms.txt` with site summary and all public links.
- **Per-route metadata (fix 5):** `src/data/seo.ts` (`ROUTES`, `getRouteMeta`) drives both the prerendered head tags and a runtime `PageMeta` component (updates title/description/canonical/og/twitter on client-side navigation). `index.html` gained a default `og:url`; canonical is rewritten per route in dist output.
- **Tests:** `tests/seo.test.js` — route coverage vs `App.tsx`, robots/llms contents, build pipeline wiring, and a guard that no deployment hostname (`<hash>.vercel.app`) appears in shipped files. `npm test` → 15/15 pass; `npm run build` → all 11 route self-checks pass.
- **Verified over HTTP** against `dist/` served with Vercel's routing order: all 11 routes 200 `text/html` with absolute canonical + route title + real content in raw HTML; `/robots.txt` 200 `text/plain`; `/sitemap.xml` 200 `application/xml` (11 URLs); `/llms.txt` 200 `text/plain`; assets/images correct types; unknown paths (e.g. `/audit`) fall back to the SPA shell as before; Googlebot/GPTBot/ClaudeBot/bingbot/PerplexityBot all receive 200.
- **Before/after evidence:** old `dist/index.html` = 2,727 bytes with **0 chars** of body text; new = 31,141 bytes with **7,226 chars** of real page text in raw HTML.
- Design, content, layout, fonts, colours, animations and functionality unchanged (no CSS/markup changes; only `main.tsx` hydrate-vs-render branch and the added head metadata).

---

## 8. Post-deploy follow-up: "Claude can't reach it" (2026-12-15, after PR #31 went live)

Verified live after the production deploy (`dpl_…` on `main`, READY/PROMOTED): `/`,
`/projects`, all six case studies serve prerendered static HTML with route-specific
titles; `/robots.txt`, `/sitemap.xml`, `/llms.txt` are real files. No Vercel
Firewall perimeter (`perimeters: []`), no password protection, no UA-based blocking,
and the public alias `fareedahadedayo.vercel.app` is anonymously reachable.

If an AI assistant still "can't reach it", the cause is almost always one of:

1. **The URL, not the site.** `https://fareedahadedayo.vercel.app/audit` was removed
   in the December 2026 redesign (see `docs/PORTFOLIO_MAINTENANCE.md` §2) — it renders
   the client-side "This page does not exist" page. Give AI tools the real URLs:
   `/`, `/projects`, `/projects/<slug>`, `/tools`, `/simulators`, `/calculator`.
2. **A Vercel preview/deployment URL.** Hostnames like
   `fareedahadedayo-git-<branch>-….vercel.app` and `<hash>.vercel.app` are behind
   Vercel SSO login (`ssoProtection: all_except_custom_domains`) and return
   "Log in to Vercel" to any anonymous fetcher, including AI bots. The only public
   URL is the apex: `https://fareedahadedayo.vercel.app`.
3. **Search-index lag.** Claude's *search* answers (Claude-SearchBot) only know the
   site after it is crawled and the sitemap is submitted (Google Search Console /
   Bing Webmaster Tools) — this takes days. User-directed fetches (Claude-User)
   work immediately now that raw HTML carries full content.

Hardening applied: `public/robots.txt` now names Anthropic's current tokens
explicitly (`ClaudeBot`, `Claude-SearchBot`, `Claude-User`, `Claude-Agent`) with
`Allow: /`, alongside the other AI bots — robots.txt groups match on the exact
product token, so naming them is more robust than relying on the `*` group alone.

Verify anytime with:
```bash
curl -s https://fareedahadedayo.vercel.app/ | grep -o 'I build automation[^<]*'
curl -s https://fareedahadedayo.vercel.app/projects/order-confirmation-risk-check | grep -o '<title>[^<]*</title>'
curl -sI https://fareedahadedayo.vercel.app/robots.txt
curl -s https://fareedahadedayo.vercel.app/robots.txt | grep -E 'Claude|sitemap' -i
```
