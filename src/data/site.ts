/**
 * Site config.
 *
 * Items marked [CONFIRM] must be resolved before publishing:
 *  - contact.email / ctas.secondary: the brief specifies reedahadedayo@gmail.com
 *    "confirm before publishing". The previous published address was
 *    fareedahadedayo08@gmail.com.
 *  - CALENDLY_URL: keep the "reedahadedayo" handle or change it (open item 5).
 *  - contact.resume: renders only once a real file exists (open item 9: no
 *    resume file has been supplied yet). Drop public/resume.pdf in and set
 *    href to '/resume.pdf' to activate the header and footer links.
 */

export type ContactLink = { label: string; href: string; detail?: string }
export type Cta = { label: string; href: string; detail?: string }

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
    // [CONFIRM] Published email (see file header).
    email: {
      label: 'Email',
      href: 'mailto:reedahadedayo@gmail.com',
      detail: 'reedahadedayo@gmail.com',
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
    // [CONFIRM] Published email (see file header).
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