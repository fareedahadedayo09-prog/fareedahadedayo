import { Link } from 'react-router-dom'
import { ProjectCard } from '../components/ProjectCard'
import { ArrowRight, CheckIcon } from '../components/Icons'
import { CalendlyEmbed, CALENDLY_LINK } from '../components/CalendlyEmbed'
import { site } from '../data/site'
import { projects } from '../data/projects'
import { about, approach } from '../data/content'
import { services } from '../data/services'
import { problemCategories } from '../data/problems'

// The featured projects cover the capability areas with the strongest
// evidence: customer lifecycle / experience, order operations, lead
// management with AI data processing, and Python automation (the Creare
// Mind internship assessment prototype). The rest live in /projects.
const FEATURED_SLUGS = [
  'glowlab-lifecycle',
  'order-confirmation-risk-check',
  'skincare-retailer-lead-generation',
  'backup-verification-workflow',
]

const featured = FEATURED_SLUGS.map((slug) => projects.find((p) => p.slug === slug)).filter(
  (p): p is (typeof projects)[number] => Boolean(p),
)

const bookingChecks = ['Talk through your current process', 'Spot repetitive work worth removing', 'Agree practical next steps']

function projectName(slug?: string): string | undefined {
  if (!slug) return undefined
  const p = projects.find((item) => item.slug === slug)
  return p?.cardTitle ?? p?.name
}

export function Home() {
  return (
    <>
      {/* ─────────────────────────── Hero ───────────────────────────── */}
      <section className="hero">
        <div className="shell">
          <div className="hero__copy hero__copy--wide">
            <span className="eyebrow">{site.roleLabel}</span>
            <h1 className="hero__headline" style={{ textWrap: 'balance' as any }}>{site.headline}</h1>
            <p className="hero__lead">{site.heroLead}</p>

            <div className="chip-row" style={{ marginTop: '1.1rem' }} aria-label="Tools and focus areas">
              {site.heroTags.map((tag) => (
                <span className="tag" key={tag}>{tag}</span>
              ))}
            </div>

            <div className="hero__actions">
              <Link to="/projects" className="btn btn--primary">
                Explore my work
                <ArrowRight width={15} height={15} />
              </Link>
              <a href={CALENDLY_LINK} target="_blank" rel="noreferrer" className="btn btn--secondary">
                Book a call
              </a>
            </div>

            <div className="hero__availability" style={{ marginTop: '0.8rem' }}>
              <span className="status-dot" aria-hidden="true" />
              {site.availability}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────── Problems ─────────────────── */}
      <section className="section" id="problems">
        <div className="shell">
          <div className="section-head">
            <span className="eyebrow"><span className="eyebrow__num">01</span>Problems</span>
            <h2>Problems I solve</h2>
            <p className="lede" style={{ marginTop: '0.6rem', maxWidth: '62ch' }}>
              Repetitive, rule-shaped work that is currently done by hand. These are the areas where a
              workflow removes the most friction.
            </p>
          </div>

          <div className="problems-grid">
            {problemCategories.map((problem) => (
              <div className="card problem-card" key={problem.id}>
                <h3 className="problem-card__title">{problem.title}</h3>
                <p className="problem-card__line">{problem.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────── Projects ─────────────────────── */}
      <section className="section section--alt" id="projects">
        <div className="shell">
          <div className="section-head section-head--row">
            <div className="section-head" style={{ marginBottom: 0, flex: '1 1 340px' }}>
              <span className="eyebrow"><span className="eyebrow__num">02</span>Selected work</span>
              <h2>Projects</h2>
            </div>
            <Link to="/projects" className="btn btn--secondary">
              All projects
              <ArrowRight width={14} height={14} />
            </Link>
          </div>

          <div className="project-grid">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── Capabilities ──────────────── */}
      <section className="section" id="capabilities">
        <div className="shell">
          <div className="section-head">
            <span className="eyebrow"><span className="eyebrow__num">03</span>Capabilities</span>
            <h2>What I build</h2>
          </div>

          <div className="services-grid">
            {services.map((svc) => {
              const refName = projectName(svc.projectRef)
              return (
                <div className="service-card" key={svc.id}>
                  <h3 className="service-card__title">{svc.title}</h3>
                  <p className="service-card__summary">{svc.summary}</p>
                  {svc.projectRef && refName ? (
                    <Link to={`/projects/${svc.projectRef}`} className="link-arrow" style={{ marginTop: '1rem' }}>
                      See it in: {refName}
                      <ArrowRight width={12} height={12} />
                    </Link>
                  ) : null}
                </div>
              )
            })}
          </div>

          <p className="muted" style={{ marginTop: '1.8rem', fontSize: '0.95rem', maxWidth: '64ch' }}>
            Want to see what automating one of these could be worth?{' '}
            <Link to="/calculator" className="link-arrow">
              The calculator works through your own numbers
              <ArrowRight width={12} height={12} />
            </Link>
          </p>
        </div>
      </section>

      {/* ───────────────── How I work ────────────────── */}
      <section className="section section--alt" id="how-i-work">
        <div className="shell">
          <div className="section-head">
            <span className="eyebrow"><span className="eyebrow__num">04</span>Approach</span>
            <h2>How I approach automation</h2>
            <p className="lede" style={{ marginTop: '0.6rem', maxWidth: '56ch' }}>
              {approach.opener}
            </p>
          </div>

          <div className="principles principles--process">
            {approach.principles.map((principle, i) => (
              <div className="principle" key={principle.title}>
                <span className="principle__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </div>
            ))}
          </div>

          <p className="muted" style={{ marginTop: '1.8rem', fontSize: '0.95rem', maxWidth: '64ch' }}>
            {approach.closing}
          </p>
        </div>
      </section>

      {/* ─────────────────────── About ─────────────────────── */}
      <section className="section" id="about">
        <div className="shell shell-narrow">
          <div className="stack" style={{ gap: '1.2rem' }}>
            <div>
              <span className="eyebrow"><span className="eyebrow__num">05</span>{about.eyebrow}</span>
              <h2 style={{ marginTop: '0.8rem' }}>Law student, self-taught builder</h2>
            </div>

            <p className="lede">{about.lead}</p>

            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="muted" style={{ fontSize: '0.95rem', lineHeight: 1.7, maxWidth: '62ch', margin: 0 }}>
                {paragraph}
              </p>
            ))}

            <dl className="stack" style={{ gap: 0, margin: 0, borderTop: '1px solid var(--border)' }}>
              {about.facts.map((fact) => (
                <div
                  key={fact.label}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(140px, 0.5fr) minmax(0, 1fr)',
                    gap: '1rem',
                    padding: '0.85rem 0',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <dt className="faint mono" style={{ fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    {fact.label}
                  </dt>
                  <dd style={{ margin: 0, fontSize: '0.9rem' }}>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ─────────────────────── Contact ─────────────────────── */}
      <section className="section" id="contact">
        <div className="shell">
          <div className="contact-surface">
            <div className="grid-2" style={{ alignItems: 'start', position: 'relative', zIndex: 1, gap: '2rem' }}>
              <div className="stack" style={{ gap: '1rem' }}>
                <span className="eyebrow"><span className="eyebrow__num">06</span>Contact</span>
                <h2 style={{ fontSize: 'clamp(1.55rem, 1.15rem + 1.9vw, 2.25rem)' }}>
                  Book a free 30-minute call
                </h2>
                <p className="lede" style={{ maxWidth: '52ch' }}>
                  Pick a time that works. We will talk through your process and whether automation fits.
                  Prefer to write instead? Send me an email any time.
                </p>

                <ul className="check-list" role="list">
                  {bookingChecks.map((item) => (
                    <li key={item}>
                      <CheckIcon width={15} height={15} style={{ color: 'var(--accent)', flex: 'none', marginTop: '0.22rem' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="faint" style={{ fontSize: '0.84rem', margin: 0, lineHeight: 1.6 }}>
                  Online via Google Meet. No obligation.
                </p>

                <div className="cluster" style={{ marginTop: '1.2rem' }}>
                  <a href={site.contact.email.draftHref ?? site.contact.email.href} className="btn btn--primary">
                    Email me
                    <ArrowRight width={15} height={15} />
                  </a>
                </div>

                <div className="contact-rows">
                  <a className="contact-row" href={site.contact.email.href}>
                    <span className="contact-row__label">Email</span>
                    <span className="contact-row__value">{site.contact.email.detail}</span>
                  </a>
                  <a className="contact-row" href={site.contact.linkedin.href} target="_blank" rel="noreferrer">
                    <span className="contact-row__label">LinkedIn</span>
                    <span className="contact-row__value">{site.contact.linkedin.detail}</span>
                  </a>
                  <a className="contact-row" href={site.contact.github.href} target="_blank" rel="noreferrer">
                    <span className="contact-row__label">GitHub</span>
                    <span className="contact-row__value">{site.contact.github.detail}</span>
                  </a>
                  <div className="contact-row">
                    <span className="contact-row__label">Location</span>
                    <span className="contact-row__value">{site.location}</span>
                  </div>
                </div>
              </div>

              <div>
                <CalendlyEmbed height={720} />
                <p className="faint" style={{ fontSize: '0.78rem', marginTop: '0.7rem', lineHeight: 1.6 }}>
                  Calendar provided by Calendly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}