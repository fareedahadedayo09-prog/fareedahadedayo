/**
 * Content blocks. Kept short and plain. Paragraphs max two sentences.
 *
 * `methodology` drives the homepage "How I work" steps.
 * `about` drives the homepage About section.
 * `documentationRules`, `privacyPrinciples` and `privacyFooter` drive the
 * /principles page.
 */

export type MethodStep = { n: number; title: string; body: string }

export const methodology: MethodStep[] = [
  {
    n: 1,
    title: 'Understand the process',
    body: 'Map how the work actually happens today, the people involved, and the places where mistakes or delays appear.',
  },
  {
    n: 2,
    title: 'Find the friction',
    body: 'Identify repetitive work, manual handoffs and failure points. Point to a real operational cost before automating anything.',
  },
  {
    n: 3,
    title: 'Design the rules',
    body: 'Write the decision rules, exception paths, and human-escalation points before writing a single workflow node.',
  },
  {
    n: 4,
    title: 'Build and test',
    body: 'Build against agreed test cases, check exceptions, and document what has and has not been verified.',
  },
  {
    n: 5,
    title: 'Hand over with clarity',
    body: 'Document what the system does, what it does not, and how to adjust it. The team running it owns the result.',
  },
]

/** About section */
export const about = {
  eyebrow: 'About',
  lead:
    'I am Fareedah Adedayo, a self-taught AI automation engineer and law student based in Abuja, Nigeria.',
  paragraphs: [
    'I build practical systems that help small e-commerce and service businesses handle repetitive work more reliably.',
    'My legal training, and my time mentoring in STEM and working with robotics, shaped how I think: clear rules, and clear points where a human steps in.',
  ],
  facts: [
    { label: 'Role', value: 'AI Automation Engineer' },
    { label: 'Approach', value: 'Understand, diagnose, design, build, validate' },
    { label: 'Focus', value: 'E-commerce operations, customer workflows, lead management' },
    { label: 'Location', value: 'Abuja, Nigeria · Remote work' },
  ],
}

/** Documentation standard, shown on /principles. */
export const documentationRules = [
  'Built, stated as built.',
  'Tested, with the test scenario.',
  'Designed only, labelled as designed.',
  'Limitations beside the results.',
]

export const privacyPrinciples = [
  {
    title: 'Do not automate a process before understanding it',
    body: 'A workflow built on an assumed process produces confident wrong answers at scale. The process is mapped first, from observation.',
  },
  {
    title: 'Do not automate a broken process',
    body: 'If the underlying process has a data problem or an ownership gap, automating it makes the problem faster and harder to trace.',
  },
  {
    title: 'Do not let an AI system invent information',
    body: 'Product facts, policy terms, payment details and customer records come from a source the system can cite.',
  },
  {
    title: 'Do not give an automation more access than it needs',
    body: 'Permissions are narrowed to the exact records a workflow requires. API keys live in the platform secret store, never in the workflow body or the repository.',
  },
  {
    title: 'Do not let AI alone make sensitive decisions',
    body: 'Refunds, complaints, disputes and anything requiring qualified judgement stop at a person, with the reason attached.',
  },
  {
    title: 'Do not silently discard uncertain cases',
    body: 'A case the system cannot decide is recorded and escalated. Dropping it quietly is the failure mode that looks like success.',
  },
]

export const privacyFooter =
  'These are working principles applied to each implementation. They are engineering responsibilities assessed per project, not legal guarantees.'