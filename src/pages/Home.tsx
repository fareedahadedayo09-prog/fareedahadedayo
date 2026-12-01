import { Link } from 'react-router-dom'
import { Portrait } from '../components/Portrait'
import { ProjectCard } from '../components/ProjectCard'
import { ToolLogo } from '../components/ToolLogo'
import { ArrowRight, CheckIcon } from '../components/Icons'
import { CalendlyEmbed, CALENDLY_LINK } from '../components/CalendlyEmbed'
import { Reveal } from '../components/Reveal'
import { site } from '../data/site'
import { projects } from '../data/projects'
import { about, methodology } from '../data/content'
import { services } from '../data/services'
import { allTools } from '../data/tools'

// GlowLab is the flagship build: it is the only project with a live demo, so it
// leads. The rest keep their existing order after it.
const FEATURED_SLUGS = ['glowlab-lifecycle', 'order-confirmation-risk-check', 'returns-refunds-handler']

const featured = FEATURED_SLUGS.map((slug) => projects.find((p) => p.slug === slug)).filter(
  (p): p is (typeof projects)[number] => Boolean(p) && p!.status !== 'planned',
)

// Short forms for the homepage. Full wording lives on /projects.
const SERVICES_SHOWN = services.slice(0, 4)

const bookingChecks = ['Talk through your current process', 'Spot repetitive work worth removing', 'Agree practical next steps']

const documentationRules = [
  'Built, stated as built.',
  'Tested, with the test scenario.',
  'Designed only, labelled as designed.',
  'Limitations beside the results.',
]

export function Home() {
  return (
    <>
      {/* ─────────────────────────── Hero ───────────────────────────── */}
      <section className="hero">
        <div className="shell">
          <div className="hero__grid hero__image-first">
            <div className="hero__copy">
              <Reveal>
                <span className="eyebrow">{site.roleLabel}</span>
                <h1 className="hero__headline" style={{ textWrap: 'balance' as any }}>{site.headline}</h1>
                <p className="hero__lead">{site.heroLead}</p>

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
              </Reveal>
            </div>

            <Reveal delay={120} y={24}>
              <Portrait />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─────────────────── Projects ─────────────────────── */}
      <section className="section" id="projects">
        <div className="shell">
          <Reveal>
            <div className="section-head section-head--row">
              <div className="section-head" style={{ marginBottom: 0, flex: '1 1 340px' }}>
                <span className="eyebrow"><span className="eyebrow__num">01</span>Work</span>
                <h2>Projects</h2>
              </div>
              <Link to="/projects" className="btn btn--secondary">
                All projects
                <ArrowRight width={14} height={14} />
              </Link>
            </div>
          </Reveal>

          <div className="project-grid">
            {featured.map((project, i) => (
              <Reveal key={project.slug} delay={i * 80} y={16}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── What I build ──────────────── */}
      <section className="section" id="services">
        <div className="shell">
          <Reveal>
            <div className="section-head section-head--row">
              <div className="section-head" style={{ marginBottom: 0, flex: '1 1 360px' }}>
                <span className="eyebrow"><span className="eyebrow__num">02</span>Services</span>
                <h2>What I build</h2>
              </div>
            </div>
          </Reveal>

          <div className="services-grid">
            {SERVICES_SHOWN.map((svc, i) => (
              <Reveal key={svc.id} delay={i * 70} y={16}>
                <div className={`service-card ${i === 0 ? 'card--featured' : ''}`}>
                  <h3 className="service-card__title">{svc.title}</h3>
                  <p className="service-card__summary">{svc.summary}</p>
                  {svc.projectRef ? (
                    <Link to={`/projects/${svc.projectRef}`} className="link-arrow" style={{ marginTop: '1rem' }}>
                      View project <ArrowRight width={12} height={12} />
                    </Link>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── Process ────────────────── */}
      <section className="section" id="process">
        <div className="shell">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow"><span className="eyebrow__num">03</span>Process</span>
              <h2>How I work</h2>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="principles principles--process">
              {methodology.map((step) => (
                <div className="principle" key={step.n}>
                  <span className="principle__num">{step.n}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────── About ─────────────────────── */}
      <section className="section" id="about">
        <div className="shell">
          <Reveal>
            <div className="grid-2" style={{ alignItems: 'start' }}>
              <div className="stack" style={{ gap: '1.3rem' }}>
                <div>
                  <span className="eyebrow"><span className="eyebrow__num">04</span>{about.eyebrow}</span>
                  <h2 style={{ marginTop: '0.8rem' }}>Law student, self-taught builder</h2>
                </div>

                <p className="lede">{about.lead}</p>

                <p className="muted" style={{ fontSize: '0.95rem', lineHeight: 1.7, maxWidth: '62ch' }}>
                  {about.paragraphs[0]}
                </p>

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

              <div className="stack" style={{ gap: '1rem' }}>
                <div className="card card--featured">
                  <div className="cluster" style={{ gap: '0.6rem', marginBottom: '0.8rem' }}>
                    <CheckIcon width={18} height={18} style={{ color: 'var(--accent)' }} />
                    <h3 style={{ margin: 0, fontSize: '1rem' }}>How I document work</h3>
                  </div>
                  <ul className="stack-sm">
                    {documentationRules.map((item) => (
                      <li key={item} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                        <CheckIcon width={15} height={15} style={{ flex: 'none', marginTop: '0.28rem', color: 'var(--accent)' }} />
                        <span className="muted" style={{ fontSize: '0.86rem' }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────────────────── Tools ─────────────────────── */}
      <section className="section" id="tools">
        <div className="shell">
          <Reveal>
            <div className="section-head section-head--row">
              <div className="section-head" style={{ marginBottom: 0, flex: '1 1 360px' }}>
                <span className="eyebrow"><span className="eyebrow__num">05</span>Stack</span>
                <h2>Tools I build with</h2>
              </div>
              <Link to="/tools" className="btn btn--secondary">
                All tools
                <ArrowRight width={14} height={14} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="tools-marquee" aria-label="Tools I work with">
              <ul className="tools-marquee__track" role="list">
                {[...allTools, ...allTools].map((tool, i) => (
                  <li key={`${tool.name}-${i}`} className="tools-marquee__tile">
                    <span className="tools-marquee__plate">
                      <ToolLogo logo={tool.logo} name={tool.name} size={38} />
                    </span>
                    <span className="tools-marquee__name">{tool.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────── Contact ────────────────────── */}
      <section className="section" id="contact">
        <div className="shell">
          <Reveal>
            <div className="contact-surface">
              <div className="grid-2" style={{ alignItems: 'start', position: 'relative', zIndex: 1, gap: '2rem' }}>
                <div className="stack" style={{ gap: '1rem' }}>
                  <span className="eyebrow"><span className="eyebrow__num">06</span>Contact</span>
                  <h2 style={{ fontSize: 'clamp(1.55rem, 1.15rem + 1.9vw, 2.25rem)' }}>
                    Book a free 30-minute call
                  </h2>
                  <p className="lede" style={{ maxWidth: '52ch' }}>
                    Pick a time that works. We will talk through your process and whether automation fits.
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

                  <div className="contact-rows">
                    <a className="contact-row" href={site.contact.email.href}>
                      <span className="contact-row__label">Email</span>
                      <span className="contact-row__value">{site.contact.email.detail}</span>
                    </a>
                    <a className="contact-row" href={site.contact.linkedin.href} target="_blank" rel="noreferrer">
                      <span className="contact-row__label">LinkedIn</span>
                      <span className="contact-row__value">{site.contact.linkedin.detail}</span>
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
          </Reveal>
        </div>
      </section>
    </>
  )
}
