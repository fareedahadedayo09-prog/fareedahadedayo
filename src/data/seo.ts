/**
 * SEO / crawler metadata — single source of truth for:
 *  - ROUTES: every route that gets prerendered to static HTML at build time
 *  - per-route <title>, description, canonical and social metadata
 *
 * Used by:
 *  - src/entry-server.tsx + scripts/prerender.js  (build-time static HTML)
 *  - src/components/PageMeta.tsx                  (runtime, client-side nav)
 *
 * When adding a non-project route in src/App.tsx, also add it to ROUTES and
 * STATIC_ROUTE_META below. Project case-study routes (/projects/:slug) are
 * picked up automatically from src/data/projects.ts.
 *
 * Only the public apex domain may be referenced — never a deployment
 * hostname (<hash>.vercel.app); tests/seo.test.js enforces this.
 */
import { site } from './site'
import { getProject, projects } from './projects'

export const siteUrl = 'https://fareedahadedayo.vercel.app'

export type RouteMeta = {
  title: string
  description: string
  /**
   * Plain-text substring expected in the rendered body. The prerender script
   * uses it as a build-time sanity check that the route rendered real content.
   */
  contentHint: string
}

const HOME_DESCRIPTION =
  'I build automation for e-commerce operations — workflows for order confirmation, returns, lead generation and customer follow-ups, with clear rules and clear points where a person steps in.'

const homeMeta: RouteMeta = {
  title: 'Fareedah Adedayo — AI Automation Engineer',
  description: HOME_DESCRIPTION,
  contentHint: site.headline,
}

const STATIC_ROUTE_META: Record<string, RouteMeta> = {
  '/projects': {
    title: 'Projects — Fareedah Adedayo',
    description:
      'Case studies of the automation systems I have built for e-commerce operations: COD order confirmation, returns and refunds handling, lead generation and qualification, and the GlowLab platform.',
    contentHint: 'Explore the workflows behind each project',
  },
  '/tools': {
    title: 'Tools and stack — Fareedah Adedayo',
    description:
      'The tools used in my documented projects — n8n, Airtable, Make, Serper, Gemini, React and more — plus other tools I am familiar with.',
    contentHint: 'The stack I build with',
  },
  '/simulators': {
    title: 'Interactive simulators — Fareedah Adedayo',
    description:
      'Walk through the decision logic of each automation yourself: COD order confirmation, returns and refunds, lead qualification and the GlowLab lifecycle engine. Simulations only, no live systems.',
    contentHint: 'Walk through the decision logic yourself',
  },
  '/calculator': {
    title: 'Automation ROI calculator — Fareedah Adedayo',
    description:
      'Estimate what automating a process could be worth by working through your own numbers. Estimates only — not guaranteed or measured savings.',
    contentHint: 'Estimate what automating a process could be worth',
  },
}

/** Every route that ships as prerendered static HTML (11 routes today). */
export const ROUTES: string[] = [
  '/',
  '/projects',
  ...projects.map((p) => `/projects/${p.slug}`),
  '/tools',
  '/simulators',
  '/calculator',
]

/** Absolute canonical URL for a pathname. */
export function routeUrl(pathname: string): string {
  return pathname === '/' ? `${siteUrl}/` : `${siteUrl}${pathname}`
}

/** Route-specific metadata; falls back to the home metadata for unknown paths. */
export function getRouteMeta(pathname: string): RouteMeta {
  const path = pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
  if (path.startsWith('/projects/')) {
    const project = getProject(path.slice('/projects/'.length))
    if (project) {
      return {
        title: `${project.cardTitle ?? project.name} — Fareedah Adedayo`,
        description: project.cardProblem ?? project.tagline,
        contentHint: project.name,
      }
    }
  }
  return STATIC_ROUTE_META[path] ?? homeMeta
}
