/**
 * Site config.
 *
 * Items marked [CONFIRM] must be resolved before publishing:
 *  - CALENDLY_URL: keep the "reedahadedayo" handle or change it (open item 5).
 *  - contact.resume: renders only once a real file exists (open item 9: no
 *    resume file has been supplied yet). Drop public/resume.pdf in and set
 *    href to '/resume.pdf' to activate the header and footer links.
 *
 * Resolved: the published email is reedahadedayo@gmail.com, confirmed by
 * the owner on 2026-12-03 (contact.email / ctas.secondary).
 */

export type ContactLink = { label: string; href: string; detail?: string; draftHref?: string }
export type Cta = { label: string; href: string; detail?: string }

// Pre-filled email draft: clicking an email button opens the visitor's mail
// app with a short structured template already in the body, so enquiries
// arrive with the useful details instead of one blank line.
const EMAIL_DRAFT_SUBJECT = 'Process automation enquiry'
const EMAIL_DRAFT_BODY = [
  'Hi Fareedah,',
  '',
  "The process I'd like to improve:",
  '- What it does today: ',
  '- Where it slows us down or causes errors: ',
  '- Tools we use now: ',
  '- Timeline (optional): ',
  '',
  'Thanks for reading.',
].join('\n')
export const EMAIL_DRAFT_HREF =
  'mailto:reedahadedayo@gmail.com' +
  `?subject=${encodeURIComponent(EMAIL_DRAFT_SUBJECT)}` +
  `&body=${encodeURIComponent(EMAIL_DRAFT_BODY)}`

// [CONFIRM] Calendly handle (open item 5).
export const CALENDLY_URL = 'https://calendly.com/reedahadedayo/30min'

export const site = {
  name: 'Fareedah Adedayo',
  wordmark: 'Fareedah Adedayo',
  wordmarkShort: 'FA',
  roleLabel: 'AI Automation Engineer · E-commerce operations',
  location: 'Abuja, Nigeria · Remote',
  availability: 'Available for remote projects.',

  headline: 'I build automation for e-commerce operations.',
  heroLead:
    'From order confirmation and returns to lead generation and customer follow-ups, I build workflows that take care of repetitive business processes. I map out how the work happens, define the rules and build systems that know when a person needs to step in.',
  // Short capability strip under the hero lead.
  heroTags: ['n8n', 'Make', 'APIs', 'AI workflows'],

  // Main navigation. Simulators, Tools and the Calculator stay reachable
  // through the footer, out of the main nav.
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/projects' },
    { label: 'What I Build', href: '/#capabilities' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' },
  ],

  contact: {
    // Confirmed by the owner (2026-12-03): reedahadedayo@gmail.com.
    email: {
      label: 'Email',
      href: 'mailto:reedahadedayo@gmail.com',
      detail: 'reedahadedayo@gmail.com',
      draftHref: EMAIL_DRAFT_HREF,
    } as ContactLink,
    linkedin: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/fareedah-adedayo-8b7b1729a',
      detail: 'linkedin.com/in/fareedah-adedayo-8b7b1729a',
    } as ContactLink,
    github: {
      label: 'GitHub',
      href: 'https://github.com/fareedahadedayo09-prog',
      detail: 'github.com/fareedahadedayo09-prog',
    } as ContactLink,
    // Renders only when href is non-empty. Awaiting the resume file (open item 9).
    resume: {
      label: 'Resume',
      href: '',
      detail: 'PDF',
    } as ContactLink,
  },

  ctas: {
    primary: {
      label: 'Book a call',
      href: CALENDLY_URL,
      detail: 'Free 30-min call',
      external: true,
    } as Cta & { external?: boolean },
    // Confirmed by the owner (2026-12-03).
    secondary: {
      label: 'Send an email',
      href: 'mailto:reedahadedayo@gmail.com',
    } as Cta,
  },

  og: {
    title: 'Fareedah Adedayo, AI Automation Engineer',
    description:
      'I build automation for e-commerce operations — workflows for order confirmation, returns, lead generation and customer follow-ups, with clear rules and clear points where a person steps in.',
    image: 'https://fareedahadedayo.vercel.app/og-preview-cream-v1.png',
  },
}

export type SiteConfig = typeof site