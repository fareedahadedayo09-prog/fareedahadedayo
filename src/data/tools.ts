/**
 * ──────────────────────────────────────────────────────────────────────────
 *  TOOLS & TECHNOLOGIES
 * ──────────────────────────────────────────────────────────────────────────
 *  Two lists, per the December 2026 implementation brief:
 *
 *   1. `projectToolStack` — tools with evidence in the documented projects
 *      on this site, grouped by role. Logos come from the official Simple
 *      Icons CDN; concepts with no single-brand logo (REST APIs, Webhooks)
 *      use a minimal custom mark from ToolCustomMarks.tsx, never an invented
 *      brand logo.
 *   2. `familiarToolNames` — other tools I am familiar with. Listed as text,
 *      not as project experience, and not a logo wall.
 *
 *  [CONFIRM] Botpress was removed 2026-12: no project uses it and the owner
 *  has not confirmed it. Add it back only with confirmation.
 */

export type ToolLogo =
  | { kind: 'simple-icons'; slug: string; hex?: string }
  | { kind: 'custom'; id: 'rest-apis' | 'webhooks' | 'pgvector' | 'airtable-interfaces' | 'serper' }

export type ToolEntry = {
  name: string
  logo: ToolLogo
}

export type ToolGroup = {
  title: string
  tools: ToolEntry[]
}

/** Tools used in the documented projects, grouped by role. */
export const projectToolStack: ToolGroup[] = [
  {
    title: 'Workflow automation',
    tools: [
      { name: 'n8n', logo: { kind: 'simple-icons', slug: 'n8n', hex: 'EA4B71' } },
      { name: 'Make', logo: { kind: 'simple-icons', slug: 'make', hex: '0D00D0' } },
    ],
  },
  {
    title: 'Databases & data',
    tools: [
      { name: 'Airtable', logo: { kind: 'simple-icons', slug: 'airtable', hex: 'FCB400' } },
      { name: 'Supabase', logo: { kind: 'simple-icons', slug: 'supabase', hex: '3ECF8E' } },
    ],
  },
  {
    title: 'AI & research',
    tools: [
      { name: 'Google Gemini', logo: { kind: 'simple-icons', slug: 'googlegemini', hex: '8E75B2' } },
      { name: 'Groq', logo: { kind: 'simple-icons', slug: 'groq', hex: 'F55036' } },
      { name: 'Serper', logo: { kind: 'custom', id: 'serper' } },
    ],
  },
  {
    title: 'Development & integrations',
    tools: [
      { name: 'React', logo: { kind: 'simple-icons', slug: 'react', hex: '61DAFB' } },
      { name: 'JavaScript', logo: { kind: 'simple-icons', slug: 'javascript', hex: 'F7DF1E' } },
      { name: 'Vercel', logo: { kind: 'simple-icons', slug: 'vercel', hex: 'FFFFFF' } },
      { name: 'REST APIs', logo: { kind: 'custom', id: 'rest-apis' } },
      { name: 'Webhooks', logo: { kind: 'custom', id: 'webhooks' } },
    ],
  },
  {
    title: 'Email',
    tools: [
      { name: 'Gmail', logo: { kind: 'simple-icons', slug: 'gmail', hex: 'EA4335' } },
    ],
  },
]

/**
 * Other tools I am familiar with. Deliberately not presented as project
 * experience: none of these powers a documented build on this site.
 * Klaviyo appears here because the GlowLab design keeps it as a planned,
 * not-yet-connected follow-up layer.
 */
export const familiarToolNames: string[] = [
  'Zapier',
  'Shopify',
  'Klaviyo',
  'ManyChat',
  'PostgreSQL',
  'pgvector',
  'Google Sheets',
  'Google Workspace',
  'Google Calendar',
  'Zoho',
  'WhatsApp',
  'Looker Studio',
  'Miro',
  'Airtable Interfaces',
]

/* Flattened backwards-compatible list for helpers and string matching. */
export type ToolStub = {
  id: string
  name: string
  hex?: string
  simpleIconSlug?: string
}

function flatten(): ToolStub[] {
  const out: ToolStub[] = []
  for (const g of projectToolStack) {
    for (const t of g.tools) {
      out.push({
        id: t.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name: t.name,
        hex: t.logo.kind === 'simple-icons' ? t.logo.hex : undefined,
        simpleIconSlug: t.logo.kind === 'simple-icons' ? t.logo.slug : undefined,
      })
    }
  }
  return out
}

export const tools = flatten()

/**
 * Display names for the technology ids used in the projects.ts tool lists.
 * Cards and filter chips render these as plain text.
 */
export const TOOL_DISPLAY_NAMES: Record<string, string> = {
  python: 'Python',
  csv: 'CSV',
  unittest: 'unittest',
  git: 'Git',
  github: 'GitHub',
  n8n: 'n8n',
  tally: 'Tally',
  airtable: 'Airtable',
  gmail: 'Gmail',
  make: 'Make',
  klaviyo: 'Klaviyo',
  supabase: 'Supabase',
  serper: 'Serper',
  gemini: 'Gemini',
  javascript: 'JavaScript',
  react: 'React',
  llm: 'LLM integration',
  webhooks: 'Webhooks',
  postgresql: 'PostgreSQL',
  vercel: 'Vercel',
}

export function toolDisplayName(id: string): string {
  return TOOL_DISPLAY_NAMES[id] ?? id
}

export default projectToolStack