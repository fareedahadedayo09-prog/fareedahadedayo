# Fareedah Adedayo — AI Automation Engineer Portfolio

A static portfolio for an AI automation engineer focused on e-commerce and online
businesses: practical workflow systems, honest project status, no backend.

Built with React 18, React Router 6, TypeScript and Vite. The production bundle is
one JS file (~96 kB gzipped) and one CSS file (~12 kB gzipped). No third-party
scripts are loaded for icons, logos or the calculator. Deployment target: Vercel
(static build, SPA rewrite in `vercel.json`). The old `netlify.toml` was removed
in the redesign because the site deploys only to Vercel.

---

## 1. Quick start

```bash
npm install
npm run dev        # http://localhost:5173
```

Other commands:

```bash
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
npm run typecheck  # type-check only
npm test           # node:test suite (simulator scenarios + social preview)
```

`npm test` asserts the four simulator keys and several scenario labels in
`src/data/simulators.ts`, and the social preview URL and dimensions in
`index.html` + `public/og-preview-cream-v1.png`. If you change those strings,
update `tests/` in the same commit.

---

## 2. What is on the site

| Route | Page |
| --- | --- |
| `/` | Home: hero → problems I solve → selected projects → capabilities → how I approach automation → about → contact (Calendly embed) |
| `/projects` | Projects index with search, category and tool filters |
| `/projects/glowlab-lifecycle` | GlowLab case study (dedicated component; see 4.6) |
| `/projects/:slug` | Case study for the other four projects (two layers: business, then technical with a jump bar) |
| `/tools` | Two lists: tools used in documented projects (logos) and other familiar tools (text) |
| `/simulators` | The four interactive simulators, each with its disclaimer |
| `/calculator` | ROI calculator (moved off the home page in the redesign) |
| `*` | 404 page |

The `/principles` page was removed in the December 2026 copy pass; its useful
ideas live in the homepage "How I approach automation" section (`approach` in
`src/data/content.ts`). Do not re-add a principles route without a new brief.

Project slugs: `order-confirmation-risk-check`, `returns-refunds-handler`,
`lead-qualification`, `skincare-retailer-lead-generation`, `glowlab-lifecycle`,
`backup-verification-workflow`.

The redesign removed the `/audit` routes. `OperationsAudit`, `VelaraPracticeAudit`,
`src/data/audit.ts` and their components were deleted; do not re-add them without
a route in `src/App.tsx`.

---

## 3. Project structure

```
├─ index.html              Meta tags, Open Graph, Twitter cards, font links
├─ vercel.json             Vercel framework, build command, SPA rewrites
├─ vite.config.ts
├─ public/
│  ├─ portrait.svg         Portrait placeholder (the hero is text-only for now)
│  ├─ favicon.svg
│  ├─ og-preview-cream-v1.png   Social sharing image (1200×630, tested)
│  └─ screenshots/         Case-study evidence screenshots
├─ projects/               Per-project READMEs (workflow exports live in repo root)
├─ tests/                  node:test suites (simulators, social preview)
└─ src/
   ├─ data/                ALL CONTENT LIVES HERE
   │  ├─ site.ts           Name, nav, contact links, CTAs, Calendly URL, OG block
   │  ├─ projects.ts       The five projects, full case studies, status prose
   │  ├─ tools.ts          Tool stack groups + display names
   │  ├─ services.ts       Capabilities ("What I build"), each linked to a project
   │  ├─ problems.ts       The five problem categories on the home page
   │  ├─ content.ts        Approach (3 principles), about
   │  ├─ simulators.ts     The four simulators, scenarios and disclaimers
   │  ├─ calculator.ts     ROI calculator fields, formulas and disclaimer
   │  └─ glowlab.ts        GlowLab-specific data (stack, tests, progress, demo URL)
   ├─ components/          Layout, ProjectCard, Simulator, ROICalculator,
   │                       CalendlyEmbed, ToolLogo, ToolCustomMarks, HashLink,
   │                       Icons, and the five GlowLab* preview components
   ├─ pages/               One component per route (see section 2)
   └─ styles/globals.css   Design tokens and all styling
```

---

## 4. How to update things

### 4.1 Contact details, GitHub and resume

All in `src/data/site.ts`:

```ts
contact: {
  email:    { label: 'Email',    href: 'mailto:you@example.com', detail: '…' },
  linkedin: { label: 'LinkedIn', href: 'https://linkedin.com/in/…', detail: '…' },
  github:   { label: 'GitHub',   href: 'https://github.com/fareedahadedayo09-prog', detail: '…' },
  resume:   { label: 'Resume',   href: '', detail: 'PDF' },   // hidden while href is ''
},
```

The header and footer render GitHub and Resume links from this object. The Resume
link appears only once `href` is non-empty: drop the PDF into `public/` (for
example `public/resume.pdf`) and set `href: '/resume.pdf'`.

The Calendly URL is the exported `CALENDLY_URL` constant in the same file. It is
used by the hero CTA, the contact section embed and `CalendlyEmbed.tsx`.

### 4.2 Project cards

A card shows exactly five things: business title, the problem, what the system
does, up to five technologies as plain text, and links to the case study and code.
There are no status badges anywhere on the site — do not re-add them.

Card copy lives on the project object in `src/data/projects.ts`:

- `cardTitle` — business-facing title (falls back to `name`)
- `cardProblem` — one or two sentences on the business problem
- `cardSolution` — one or two sentences on what the system does
- `tools` — the technology list (first five are shown, display names via
  `toolDisplayName()` in `src/data/tools.ts`)
- `repoUrl` — optional; the "View code" link only renders when present
- `liveDemoUrl` — optional; a "Live demo" link renders next to "View code"
- `assessmentFeedback` — optional mentor assessment (`quote`, `attribution`,
  `rating`, `date`); renders as an expandable "Assessment feedback" block on
  the card and a section on the case study. Assessment record only — never
  present it as a testimonial

To add a project: copy an existing object, change `slug`, fill in the fields, add
it to the `projects` array. It appears on `/projects`, the home grid (if featured)
and gets its own route automatically.

### 4.3 Case studies (the four generic ones)

`src/pages/ProjectCaseStudy.tsx` renders every project except GlowLab. Structure:

1. **Business layer** — `#problem`, `#solution`, `#human` (automated vs human
   decisions), `#takeaway` (what a business owner takes from it).
2. **Technical layer** — jump bar (`#architecture`, `#workflow`, `#integrations`,
   `#logic`, `#decisions`, `#testing`, `#limitations`, `#code`) built from the
   project's `technical` object.

Honesty fields, all plain sentences (no chips, no badges):

- `statusNote` — the notice at the top of the case study ("In plain terms.")
- `statusDetail` — used in the data model; keep it consistent with `statusNote`
- `result.disclaimer` — shown under the results
- `technical.limitations` — rendered as-is

Results are written as sentences in `result.points`. Never add measured outcomes,
clients, revenue or production-deployment claims; the standing rule for this site
is that gaps stay marked `[CONFIRM]` in code comments until the owner confirms.

### 4.4 Simulators

`src/data/simulators.ts` defines four simulators (`cod`, `returns`, `lead`,
`glowlab`), their scenarios and disclaimers. `src/components/Simulator.tsx` renders
them; every simulator carries the "Simulation only · no live systems" tag.
`projectSlug` links a simulator to its case study. The test suite pins several
scenario labels — run `npm test` after editing.

### 4.5 Tool stack

`src/data/tools.ts` keeps two lists, per the December 2026 copy brief:
`projectToolStack` (`{ title, tools[] }` groups for tools used in the documented
projects) and `familiarToolNames` (other tools, rendered as plain text, never as
project experience). Custom marks (REST APIs, webhooks, pgvector, Airtable
Interfaces, Serper) live in `src/components/ToolCustomMarks.tsx`; everything else
uses simple-icons slugs via `ToolLogo`. `TOOL_DISPLAY_NAMES` maps tool ids to the
names shown on project cards and the `/projects` filter chips.

Only move a tool into `projectToolStack` with evidence of real use in a project
on this repo, or confirmation from the owner. OpenAI, Anthropic and Botpress were
removed in the redesign for lack of evidence; Zapier, Shopify, Klaviyo, ManyChat
and the rest were moved to the familiar list — see the comments in the file.

### 4.6 GlowLab

GlowLab has a dedicated case study component (`src/pages/GlowLabCaseStudy.tsx`)
because it is an ongoing project with its own data (`src/data/glowlab.ts`) and
preview components (`GlowLabLiveDemo`, `GlowLabArchitecture`, `GlowLabWorkflow`,
`GlowLabProgress`, `GlowLabShots`). The demo URL is `GLOWLAB_DEMO_URL`. The route
`/projects/glowlab-lifecycle` is registered before `:slug` so it wins.

### 4.7 ROI calculator

`src/data/calculator.ts` holds `CALC_FIELDS`, the formulas (`calcResults`) and
`CALC_DISCLAIMER`; `src/components/ROICalculator.tsx` renders it on `/calculator`.
It runs entirely in the browser and makes no network call. Keep the disclaimer:
estimates are not guaranteed savings and not measured results.

### 4.8 Homepage sections

`src/pages/Home.tsx`, in order: hero → problems (`src/data/problems.ts`) →
featured projects (`FEATURED_SLUGS` in the page file) → capabilities
(`src/data/services.ts`, each with an optional `projectRef` link, plus a link
to the calculator) → how I approach automation (`approach` in
`src/data/content.ts`) → about (`about` in the same file) → contact (Calendly
embed + contact rows).

---

## 5. Deploy to Vercel

The site is fully static. `vercel.json` sets the framework, build command
(`npm run build`) and output directory (`dist`), and rewrites every route to
`index.html` so deep links like `/projects/returns-refunds-handler` survive a
hard refresh. Do not delete that rewrite.

- No environment variables are needed. There are no API keys or secrets.
- Push to GitHub and let Vercel deploy, or run `vercel --prod` locally.
- Custom domains: add them in the Vercel project settings; no code change.

If the site ever needs to deploy somewhere else, add that platform's config back —
but as of the redesign, Vercel is the only target and `netlify.toml` is gone.

---

## 6. Quality checklist (run before every publish)

- [ ] `npm run build` passes (type-check included) and `npm test` is 7/7.
- [ ] Every nav link resolves, desktop and mobile (mobile menu at ≤1100px).
- [ ] Each project card opens its case study; GlowLab opens its dedicated page.
- [ ] Case-study jump bar anchors all resolve.
- [ ] GitHub and resume links behave as configured in `site.ts`.
- [ ] All four simulators load with their disclaimers visible.
- [ ] Contact section: Calendly embed loads; email/LinkedIn/GitHub links work.
- [ ] Layout checked at 375px and 1280px.
- [ ] No status badges, verification chips, "Coming soon" controls, logo walls,
      gradients, glow effects or decorative animation anywhere.
- [ ] Repo-wide search for the reserved alternate handle (Stage 5 check) returns zero results.
- [ ] No fabricated metrics, clients, testimonials or production-deployment claims.
- [ ] Every open item is still marked `[CONFIRM]` in code (grep for it).

---

## 7. Open items (marked `[CONFIRM]` in code)

These block publication of specific details, not the build:

1. ~~Published email~~ — resolved: `reedahadedayo@gmail.com` confirmed by the
   owner (2026-12-03).
2. Calendly handle — keep `reedahadedayo` or change it (`CALENDLY_URL`).
3. Tally — whether a Tally form is connected to the COD intake (it was removed
   from the project's tool list until confirmed).
4. BrightSun — treated as a solar lead-qualification use case with no real
   company relationship; confirm the Hot/Warm/Cold/Not-a-fit categories.
5. Dashboard — repo and its relation to the skincare pipeline are unverified;
   the deployment could not be inspected.
6. Skincare technical assessment — who received it is unconfirmed; the case study
   describes it as independent and unnamed.
7. GlowLab storefront stack — the "React" claim was removed (the demo serves
   static HTML); confirm before re-adding.
8. GlowLab case-study code link — no public repo; the card has no code link.
9. Resume PDF and portrait photo — not supplied; the resume link stays hidden and
   the hero is text-only until they arrive.
10. Hubroot screenshots — purpose unconfirmed; not used anywhere.

---

## 8. Deliberate honesty notes (preserve when editing)

- The COD workflow is a **demonstration built with sample orders**, not a live
  system. The owner confirmed (2026-12-03) that **every feature has been tested
  with sample orders and works** — duplicate detection, reminders, staff alerts
  and the escalation path. The demonstration status (not live) still stands.
- The returns handler is a **prototype**: validation and policy evaluation are
  built and walkthrough-tested; conflict detection is designed but not built; the
  escalation queue is not connected.
- BrightSun is a **solar lead-qualification use case** demonstrated with test
  enquiries. No sentence may imply a real company website or relationship.
- The skincare pipeline is an **independent technical-assessment prototype** with
  demonstration research criteria. Groq (Llama 3.3 70B) is a **fallback in this
  project only**; Gemini 2.5 Flash at temperature 0.1 is the primary extractor.
- GlowLab is a **fictional brand** and an ongoing project. The storefront and Lumi
  run as a public demo; the automation is a prototype. Lumi returned a busy state
  during checks — never describe it as reliably answering. Klaviyo is planned, not
  connected. No recovered orders or conversion results are claimed.
- The Backup Verification Workflow is a **Python prototype on synthetic data with
  mock connectors**, built for a Creare Mind internship assessment (9 automated
  tests). The live demo repeats the Python rules in the browser; the Python
  program is the main prototype. Its mentor feedback is an assessment record
  (labelled "Assessment feedback", rating 5/5.0, 13 December 2026), not a
  testimonial, and no real backup system or alert channel is connected.
- The ROI calculator separates cost reduction, revenue impact and risk reduction
  so nothing is double-counted, and carries its own disclaimer.
- Simulators never claim to touch live systems; every one is labelled.

---

## 9. Crawler & search-engine access (prerender + robots/sitemap/llms.txt)

`npm run build` now ends with a prerender step (added 2026-12-15; see
`docs/AI-CRAWLER-ACCESS-DIAGNOSIS.md`):

1. `vite build` — client bundle into `dist/` (unchanged).
2. `vite build --ssr src/entry-server.tsx --outDir dist-ssr` — small SSR bundle
   (React is inlined via `ssr.noExternal` in `vite.config.ts`; no browser or
   puppeteer needed, so it is reliable in Vercel builds).
3. `node scripts/prerender.js` — renders every route in `ROUTES`
   (`src/data/seo.ts`) with `react-dom/server` + `StaticRouter`, writes
   `dist/<route>/index.html` with per-route `<title>`/description/canonical/
   og/twitter tags injected into `<head>`, writes `dist/sitemap.xml`, and
   self-checks each page (non-empty body, content hint, title, canonical).
   The build **fails** if any check fails.

Vercel serves real files **before** the SPA catch-all rewrite in
`vercel.json`, so prerendered pages and `public/robots.txt` /
`public/llms.txt` are served as-is; the rewrite remains only as the
fallback for unknown paths (client-side 404). `src/main.tsx` hydrates the
prerendered markup (`hydrateRoot`) when `#root` has content.

- Add a **project**: just add it to `src/data/projects.ts` — its route is
  picked up automatically by `ROUTES` and gets per-route meta from the
  project data.
- Add a **static route** (like `/tools`): add the route in `src/App.tsx`,
  add the path to `ROUTES` and an entry in `STATIC_ROUTE_META` in
  `src/data/seo.ts`.
- `src/components/PageMeta.tsx` keeps title/meta/canonical correct during
  client-side navigation.
- Only `https://fareedahadedayo.vercel.app` may appear in shipped files —
  never a deployment hostname (`<hash>.vercel.app`). `tests/seo.test.js`
  enforces this, along with route coverage and the robots/llms contents.
- After deploying, submit `https://fareedahadedayo.vercel.app/sitemap.xml`
  in Google Search Console and Bing Webmaster Tools.
