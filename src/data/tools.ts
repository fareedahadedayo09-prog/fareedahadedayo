/**
 * ──────────────────────────────────────────────────────────────────────────
 *  TOOLS & TECHNOLOGIES, visual logo grid data
 * ──────────────────────────────────────────────────────────────────────────
 *  Ordered list of groups, each with a set of tools. Logos come from the
 *  official Simple Icons CDN for recognised brands. For concepts with no
 *  single-brand logo (REST APIs, Webhooks, pgvector, Airtable Interfaces)
 *  we render a minimal custom mark defined in ToolCustomMarks.tsx, never
 *  an invented brand logo.
 * ──────────────────────────────────────────────────────────────────────────
 */

export type ToolLogo =
  | { kind: 'simple-icons'; slug: string; hex?: string }
  | { kind: 'custom'; id: 'rest-apis' | 'webhooks' | 'pgvector' | 'airtable-interfaces' }

export type ToolEntry = {
  name: string
  logo: ToolLogo
}

export type ToolGroup = {
  title: string
  tools: ToolEntry[]
}

export const toolStack: ToolGroup[] = [
  {
    title: 'Built With',
    tools: [
      { name: 'n8n', logo: { kind: 'simple-icons', slug: 'n8n', hex: 'EA4B71' } },
      { name: 'Airtable', logo: { kind: 'simple-icons', slug: 'airtable', hex: '18BFFF' } },
      { name: 'Gmail', logo: { kind: 'simple-icons', slug: 'gmail', hex: 'EA4335' } },
      { name: 'Tally', logo: { kind: 'simple-icons', slug: 'tally', hex: '0F172A' } },
      { name: 'OpenAI', logo: { kind: 'simple-icons', slug: 'openai', hex: 'FFFFFF' } },
      { name: 'Google Gemini', logo: { kind: 'simple-icons', slug: 'googlegemini', hex: '8E75B2' } },
      { name: 'REST APIs', logo: { kind: 'custom', id: 'rest-apis' } },
      { name: 'Webhooks', logo: { kind: 'custom', id: 'webhooks' } },
    ],
  },
  {
    title: 'Worked With / Explored',
    tools: [
      { name: 'Make', logo: { kind: 'simple-icons', slug: 'make', hex: '0D00D0' } },
      { name: 'Shopify', logo: { kind: 'simple-icons', slug: 'shopify', hex: '96BF48' } },
      { name: 'Klaviyo', logo: { kind: 'simple-icons', slug: 'klaviyo', hex: '4A37E8' } },
      { name: 'Zapier', logo: { kind: 'simple-icons', slug: 'zapier', hex: 'FF4A00' } },
      { name: 'Anthropic', logo: { kind: 'simple-icons', slug: 'anthropic', hex: 'D97757' } },
    ],
  },
  {
    title: 'Currently Learning',
    tools: [
      { name: 'pgvector', logo: { kind: 'custom', id: 'pgvector' } },
      { name: 'Airtable Interfaces', logo: { kind: 'custom', id: 'airtable-interfaces' } },
      { name: 'Botpress', logo: { kind: 'simple-icons', slug: 'botpress', hex: 'F77026' } },
      { name: 'ManyChat', logo: { kind: 'simple-icons', slug: 'manychat', hex: '0084FF' } },
    ],
  },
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
  for (const g of toolStack) {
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

/** Flat list of ToolEntry entries for the homepage marquee. */
export const allTools: ToolEntry[] = toolStack.flatMap((g) => g.tools)

export const toolCategories = toolStack.map((g, i) => ({
  id: g.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  title: g.title,
  order: i,
}))

export default toolStack
