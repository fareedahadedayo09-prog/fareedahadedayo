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
  roleLabel: 'AI Automation Engineer',
  location: 'Abuja, Nigeria · Remote',
  availability: 'Available for remote projects.',

  headline: 'Automation for better\u2011run e\u2011commerce operations.',
  heroLead:
    'I build AI automation workflows for online businesses: order checks, customer replies, returns and lead follow-ups, so your team can focus on growing.',

  nav: [
    { label: 'Projects', href: '/projects' },
    { label: 'Capabilities', href: '/#capabilities' },
    { label: 'How I Work', href: '/#how-i-work' },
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
      'Automation for better-run e-commerce operations. Order checks, customer replies, returns and lead follow-ups handled by reliable workflows.',
    image: 'https://fareedahadedayo.vercel.app/og-preview-cream-v1.png',
  },
}

export type SiteConfig = typeof site