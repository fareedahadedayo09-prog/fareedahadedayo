/**
 * Content blocks. Kept short and plain. Paragraphs max two sentences.
 *
 * `approach` drives the homepage "How I approach automation" section.
 * `about` drives the homepage About section.
 */

export type Principle = { title: string; body: string }

/**
 * "How I approach automation". The opening line and the three principles
 * follow the copy approved in the December 2026 implementation brief; the
 * useful ideas from the deleted /principles page (understand before
 * automating, never let a system invent information, escalate uncertain
 * cases) are folded into the principle bodies.
 */
export const approach = {
  opener: 'The tool comes last. The process comes first.',
  principles: [
    {
      title: 'Understand the process first',
      body: 'Before I choose a tool, I map how the work actually happens: who does what, where things are handed over, and where mistakes or delays appear. A workflow built on an assumed process fails at scale.',
    },
    {
      title: 'Ground decisions in real information',
      body: 'Product facts, policy terms and customer records come from sources the system can cite. When the information is not there, the workflow says so instead of guessing.',
    },
    {
      title: 'Know when a person steps in',
      body: 'Refunds, disputes and anything needing judgement stop at a person, with the reason recorded. Uncertain cases are escalated, never silently dropped.',
    },
  ] satisfies Principle[],
  closing:
    'The goal is not to remove people from the process. It is to make the routine work run reliably, and the work that needs a person get one at the right moment.',
}

/** About section */
export const about = {
  eyebrow: 'About',
  lead:
    "I'm Fareedah Adedayo, a law student in Abuja who builds AI automation workflows.",
  paragraphs: [
    'Studying law is close to automation work at heart: rules, edge cases, and what should happen when the rules do not cover a situation. I am self-taught as a builder.',
    'Mentoring students in STEM and working with robotics shaped the same instinct: understand the process, write the rules down, and know when a person needs to take over.',
  ],
  facts: [
    { label: 'Role', value: 'AI Automation Engineer' },
    { label: 'Approach', value: 'Process first, then tools' },
    { label: 'Focus', value: 'E-commerce operations, customer workflows, lead management' },
    { label: 'Location', value: 'Abuja, Nigeria · Remote work' },
  ],
}