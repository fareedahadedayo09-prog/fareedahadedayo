import { useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Project } from '../data/projects'
import { getProject, relatedProjects } from '../data/projects'
import { toolDisplayName } from '../data/tools'
import { ArrowRight, CheckIcon, AlertIcon } from '../components/Icons'
import { ImageLightbox } from '../components/ImageLightbox'
import { ProjectCard } from '../components/ProjectCard'
import { SIMULATORS } from '../data/simulators'

/**
 * Case study, two layers.
 *
 * Business layer (always visible, reads top to bottom):
 *   problem -> what the system does -> automated vs human -> takeaway.
 *
 * Technical layer (jump bar):
 *   architecture, workflow, integrations & APIs, data & logic,
 *   decisions & trade-offs, testing, limitations, code.
 *
 * No status badges and no verification chips anywhere: honest status is a
 * plain sentence (statusNote) at the top and plain sentences in Testing.
 */

function hasContent(list?: string[]): boolean {
  return Boolean(list && list.length > 0)
}

function techSections(project: Project): { id: string; label: string }[] {
  const t = project.technical
  const sections: { id: string; label: string }[] = [
    { id: 'architecture', label: 'Architecture' },
    { id: 'workflow', label: 'Workflow' },
    { id: 'integrations', label: 'Integrations & APIs' },
  ]
  if (hasContent(t.decisionLogic) || hasContent(t.validation)) {
    sections.push({ id: 'logic', label: 'Data & logic' })
  }
  if (hasContent(t.exceptions) || hasContent(project.takeaways?.map((x) => x.body))) {
    sections.push({ id: 'decisions', label: 'Decisions & trade-offs' })
  }
  sections.push({ id: 'testing', label: 'Testing' })
  if (project.assessmentFeedback) {
    sections.push({ id: 'assessment', label: 'Assessment feedback' })
  }
  if (hasContent(t.limitations)) {
    sections.push({ id: 'limitations', label: 'Limitations' })
  }
  sections.push({ id: 'code', label: 'Code' })
  return sections
}

function SubHead({ children }: { children: ReactNode }) {
  return <h4 className="cs-subhead mono">{children}</h4>
}

export function ProjectCaseStudy() {
  const { slug } = useParams()
  const project = slug ? getProject(slug) : undefined
  const [coverOpen, setCoverOpen] = useState(false)

  if (!project) {
    return (
      <section className="section">
        <div className="shell-narrow">
          <span className="eyebrow">Not found</span>
          <h1 style={{ marginTop: '1rem' }}>That case study does not exist</h1>
          <p className="lede" style={{ marginTop: '1rem' }}>
            The project link is either out of date or the project has not been published yet.
          </p>
          <Link to="/projects" className="btn btn--secondary" style={{ marginTop: '1.6rem' }}>
            Back to all projects
            <ArrowRight width={14} height={14} />
          </Link>
        </div>
      </section>
    )
  }

  const related = relatedProjects(project)
  const simulator = Object.values(SIMULATORS).find((item) => item.projectSlug === project.slug)
  const t = project.technical
  const tech = techSections(project)

  return (
    <article>
      {/* ─────── Intro ─────── */}
      <section className="cs-hero">
        <div className="shell">
          <div className="cs-hero__top">
            <Link to="/projects" className="link-arrow" style={{ fontSize: '0.84rem' }}>
              <ArrowRight width={13} height={13} style={{ transform: 'rotate(180deg)' }} />
              All projects
            </Link>

            <h1 className="cs-hero__title">{project.name}</h1>
            <p className="lede" style={{ marginTop: '0.6rem' }}>{project.tagline}</p>

            <p className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.6rem', letterSpacing: '0.02em' }}>
              {project.tools.slice(0, 5).map(toolDisplayName).join(' · ')}
            </p>

            {project.statusNote ? (
              <div className="notice" style={{ marginTop: '1.1rem' }}>
                <strong>In plain terms.</strong> {project.statusNote}
              </div>
            ) : null}

            <div className="cluster" style={{ gap: '1.2rem', marginTop: '1.1rem', flexWrap: 'wrap' }}>
              {simulator ? (
                <Link to={`/simulators#sim-${simulator.id}`} className="link-arrow">
                  Explore the interactive walkthrough
                  <ArrowRight width={13} height={13} />
                </Link>
              ) : null}
              {project.repoUrl ? (
                <a href={project.repoUrl} target="_blank" rel="noreferrer" className="link-arrow">
                  {project.slug === 'skincare-retailer-lead-generation'
                    ? 'View code and notes on GitHub'
                    : project.slug === 'backup-verification-workflow'
                      ? 'View the Python code on GitHub'
                      : 'View the workflow export on GitHub'}
                  <ArrowRight width={13} height={13} />
                </a>
              ) : null}
              {project.liveDemoUrl ? (
                <a href={project.liveDemoUrl} target="_blank" rel="noreferrer" className="link-arrow">
                  Open the live demo
                  <ArrowRight width={13} height={13} />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: 'clamp(4rem, 3rem + 4vw, 6rem)' }}>
        <div className="shell shell-narrow">
          {project.cover ? (
            <>
              <figure className="cs-cover">
                <button
                  type="button"
                  className="cs-cover__trigger"
                  onClick={() => setCoverOpen(true)}
                  aria-label={`Open a zoomable view of the ${project.name} workflow diagram`}
                >
                  <img src={project.cover.image} alt={project.cover.alt} decoding="async" />
                </button>
                <figcaption className="muted">
                  The {project.name} workflow at a glance. Click the diagram to open it in a zoomable
                  viewer.
                </figcaption>
              </figure>
              <ImageLightbox
                open={coverOpen}
                onClose={() => setCoverOpen(false)}
                src={project.cover.image}
                alt={project.cover.alt}
                label={`${project.name} workflow diagram`}
              />
            </>
          ) : null}

          {/* ═══════════ Business layer ═══════════ */}
          <div className="cs-layer">
            <span className="cs-layer__label mono">The business case</span>
          </div>

          <section className="cs-section" id="problem">
            <div className="cs-section__head">
              <span className="cs-section__num">01 · Problem</span>
              <h2 style={{ fontSize: 'clamp(1.4rem, 1.05rem + 1.5vw, 2rem)' }}>
                Why this system needed to exist
              </h2>
            </div>
            <p style={{ fontSize: '1.02rem' }}>{project.problem.summary}</p>
            <p className="muted" style={{ fontSize: '0.96rem', lineHeight: 1.75, marginTop: '0.8rem' }}>
              <strong style={{ color: 'var(--text)' }}>Why it matters. </strong>
              {project.problem.whyItMatters}
            </p>
            <ul className="bullets" style={{ marginTop: '1rem' }}>
              {project.problem.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </section>

          <section className="cs-section" id="solution">
            <div className="cs-section__head">
              <span className="cs-section__num">02 · What the system does</span>
              <h2 style={{ fontSize: 'clamp(1.4rem, 1.05rem + 1.5vw, 2rem)' }}>
                The system, in one paragraph
              </h2>
            </div>
            <p style={{ fontSize: '1rem' }}>{project.solution.summary}</p>
          </section>

          <section className="cs-section" id="human">
            <div className="cs-section__head">
              <span className="cs-section__num">03 · Automated vs human</span>
              <h2 style={{ fontSize: 'clamp(1.4rem, 1.05rem + 1.5vw, 2rem)' }}>
                What the system decides, and what stays with a person
              </h2>
            </div>
            <div className="grid-2" style={{ gap: '1.2rem' }}>
              <div className="card" style={{ padding: '1.2rem 1.3rem' }}>
                <div className="cluster" style={{ gap: '0.5rem', marginBottom: '0.6rem' }}>
                  <CheckIcon width={15} height={15} style={{ color: 'var(--accent)', flex: 'none' }} />
                  <h4 style={{ margin: 0, fontSize: '0.95rem' }}>What is automated</h4>
                </div>
                <ul className="bullets" style={{ fontSize: '0.88rem' }}>
                  {project.solution.automated.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
              <div className="card" style={{ padding: '1.2rem 1.3rem' }}>
                <div className="cluster" style={{ gap: '0.5rem', marginBottom: '0.6rem' }}>
                  <AlertIcon width={15} height={15} style={{ color: 'var(--status-progress)', flex: 'none' }} />
                  <h4 style={{ margin: 0, fontSize: '0.95rem' }}>What stays with a person</h4>
                </div>
                <ul className="bullets" style={{ fontSize: '0.88rem' }}>
                  {project.solution.humanControl.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
            </div>
          </section>

          {project.businessTakeaway ? (
            <section className="cs-section" id="takeaway">
              <div className="cs-section__head">
                <span className="cs-section__num">04 · Takeaway</span>
                <h2 style={{ fontSize: 'clamp(1.4rem, 1.05rem + 1.5vw, 2rem)' }}>
                  What a business owner can take from it
                </h2>
              </div>
              <div className="card card--featured" style={{ padding: '1.3rem 1.4rem' }}>
                <p style={{ fontSize: '1rem', margin: 0 }}>{project.businessTakeaway}</p>
              </div>
            </section>
          ) : null}

          {/* ═══════════ Technical layer ═══════════ */}
          <div className="cs-layer" style={{ marginTop: '3rem' }}>
            <span className="cs-layer__label mono">Technical layer</span>
            <h2 style={{ marginTop: '0.6rem', fontSize: 'clamp(1.5rem, 1.1rem + 1.8vw, 2.1rem)' }}>
              How it is built
            </h2>
            <p className="muted" style={{ fontSize: '0.95rem', maxWidth: '64ch' }}>
              The same system, written for the people who will maintain it. Jump to a section below.
            </p>
          </div>

          <nav className="cs-jump" aria-label="Technical sections">
            {tech.map((section) => (
              <a key={section.id} href={`#${section.id}`}>{section.label}</a>
            ))}
          </nav>

          <section className="cs-section" id="architecture">
            <div className="cs-section__head">
              <span className="cs-section__num">Architecture</span>
              <h3 style={{ fontSize: '1.15rem' }}>How the pieces fit together</h3>
            </div>
            <p style={{ fontSize: '0.98rem' }}>{t.summary}</p>
            {hasContent(t.dataFlow) ? (
              <>
                <SubHead>Data flow</SubHead>
                <ul className="bullets">
                  {t.dataFlow!.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </>
            ) : null}

            {project.heroVisual?.image ? (
              <figure style={{ margin: '1.6rem 0 0' }}>
                <a href={project.heroVisual.image} target="_blank" rel="noreferrer" aria-label={`Open the ${project.name} workflow overview in a new tab`}>
                  <img src={project.heroVisual.image} alt={project.heroVisual.caption ?? `${project.name} workflow overview`} loading="lazy" decoding="async" style={{ display: 'block', width: '100%', height: 'auto', borderRadius: '12px', border: '1px solid var(--border)' }} />
                </a>
                <figcaption className="muted" style={{ fontSize: '0.85rem', marginTop: '0.7rem' }}>
                  {project.heroVisual.caption ?? `${project.name} workflow overview`}. Open the image to see it in full size.
                </figcaption>
              </figure>
            ) : null}

            {project.workflowScreenshot ? (
              <figure style={{ margin: '1.6rem 0 0' }}>
                <a href={project.workflowScreenshot} target="_blank" rel="noreferrer" aria-label={`Open the ${project.name} workflow canvas in a new tab`}>
                  <img src={project.workflowScreenshot} alt={project.workflowScreenshotAlt ?? `${project.name} workflow canvas`} loading="lazy" style={{ display: 'block', width: '100%', height: 'auto', borderRadius: '12px', border: '1px solid var(--border)' }} />
                </a>
                <figcaption className="muted" style={{ fontSize: '0.85rem', marginTop: '0.7rem' }}>
                  The workflow canvas for {project.name}. Open the image to see it in full size.
                </figcaption>
              </figure>
            ) : null}
          </section>

          <section className="cs-section" id="workflow">
            <div className="cs-section__head">
              <span className="cs-section__num">Workflow</span>
              <h3 style={{ fontSize: '1.15rem' }}>The process, step by step</h3>
            </div>
            <ol className="bullets">
              {project.workflow.map((step) => (
                <li key={step.id}><strong>{step.title}.</strong> {step.detail}</li>
              ))}
            </ol>
          </section>

          <section className="cs-section" id="integrations">
            <div className="cs-section__head">
              <span className="cs-section__num">Integrations &amp; APIs</span>
              <h3 style={{ fontSize: '1.15rem' }}>What it connects to</h3>
            </div>
            <p className="mono" style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              {project.tools.map(toolDisplayName).join(' · ')}
            </p>
            {t.examplePayload ? (
              <div className="tech-block" style={{ marginTop: '1.2rem' }}>
                <div className="tech-block__title">Example inbound payload (illustrative)</div>
                <pre className="code-block">{t.examplePayload}</pre>
              </div>
            ) : null}
          </section>

          {hasContent(t.decisionLogic) || hasContent(t.validation) ? (
            <section className="cs-section" id="logic">
              <div className="cs-section__head">
                <span className="cs-section__num">Data processing &amp; logic</span>
                <h3 style={{ fontSize: '1.15rem' }}>How decisions are made</h3>
              </div>
              {hasContent(t.decisionLogic) ? (
                <>
                  <SubHead>Decision logic</SubHead>
                  <ul className="bullets">
                    {t.decisionLogic!.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </>
              ) : null}
              {hasContent(t.validation) ? (
                <>
                  <SubHead>Validation</SubHead>
                  <ul className="bullets">
                    {t.validation!.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </>
              ) : null}
            </section>
          ) : null}

          {hasContent(t.exceptions) || (project.takeaways && project.takeaways.length > 0) ? (
            <section className="cs-section" id="decisions">
              <div className="cs-section__head">
                <span className="cs-section__num">Decisions &amp; trade-offs</span>
                <h3 style={{ fontSize: '1.15rem' }}>The calls that shaped this build</h3>
              </div>
              {hasContent(t.exceptions) ? (
                <>
                  <SubHead>Exceptions &amp; error handling</SubHead>
                  <ul className="bullets">
                    {t.exceptions!.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </>
              ) : null}
              {project.takeaways && project.takeaways.length > 0 ? (
                <>
                  <SubHead>Engineering lessons</SubHead>
                  <div className="takeaway-grid">
                    {project.takeaways.map((tk) => (
                      <article className="takeaway" key={tk.title}>
                        <h3>{tk.title}</h3>
                        <p>{tk.body}</p>
                      </article>
                    ))}
                  </div>
                </>
              ) : null}
            </section>
          ) : null}

          <section className="cs-section" id="testing">
            <div className="cs-section__head">
              <span className="cs-section__num">Testing</span>
              <h3 style={{ fontSize: '1.15rem' }}>What was tested, and what was not</h3>
            </div>
            <p style={{ fontSize: '0.98rem' }}>{project.result.summary}</p>
            {project.result.points.length > 0 ? (
              <ul className="results-list" style={{ marginTop: '1.1rem' }}>
                {project.result.points.map((p, i) => (
                  <li key={i}>
                    <span>{p.text}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {project.result.disclaimer ? (
              <div className="notice notice--warn" style={{ marginTop: '1.2rem' }}>
                <strong>Note on evidence.</strong> {project.result.disclaimer}
              </div>
            ) : null}

            {project.evidencePlaceholder && !project.evidence?.length ? (
              <div style={{ marginTop: '1.4rem' }}>
                <SubHead>{project.evidencePlaceholder.title}</SubHead>
                <p style={{ fontSize: '0.92rem' }}>{project.evidencePlaceholder.body}</p>
                <ul className="bullets" style={{ marginTop: '0.6rem' }}>
                  {project.evidencePlaceholder.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ) : null}

            {project.evidence?.length ? (
              <details className="evidence-details" style={{ marginTop: '1.6rem' }}>
                <summary className="evidence-summary">
                  <span><span className="mono evidence-label">Evidence</span><strong>View supporting screenshots</strong></span>
                  <span className="evidence-toggle" aria-hidden="true">+</span>
                </summary>
                <div className="evidence-body">
                  <p className="muted">{project.evidenceIntro ?? 'Select an image to view it at full size.'}</p>
                  {project.evidence.map((item) => (
                    <figure className="evidence-figure" key={item.image}>
                      <figcaption>
                        <h3>{item.title}</h3>
                        <p className="muted">{item.description}</p>
                      </figcaption>
                      <a href={item.image} target="_blank" rel="noreferrer" aria-label={`Open ${item.title} screenshot in a new tab`}>
                        <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                      </a>
                    </figure>
                  ))}
                </div>
              </details>
            ) : null}
          </section>

          {project.assessmentFeedback ? (
            <section className="cs-section" id="assessment">
              <div className="cs-section__head">
                <span className="cs-section__num">Assessment feedback</span>
                <h3 style={{ fontSize: '1.15rem' }}>Mentor assessment of the sample run</h3>
              </div>
              <div className="card card--featured" style={{ padding: '1.3rem 1.4rem' }}>
                <p className="project-card__label" style={{ marginBottom: '0.55rem' }}>
                  Assessment feedback
                </p>
                <blockquote className="assessment-feedback__quote" style={{ fontSize: '1rem' }}>
                  <p>“{project.assessmentFeedback.quote}”</p>
                </blockquote>
                <p className="assessment-feedback__meta">
                  {project.assessmentFeedback.attribution} · Assessment rating:{' '}
                  {project.assessmentFeedback.rating} · {project.assessmentFeedback.date}
                </p>
              </div>
            </section>
          ) : null}

          {hasContent(t.limitations) ? (
            <section className="cs-section" id="limitations">
              <div className="cs-section__head">
                <span className="cs-section__num">Limitations</span>
                <h3 style={{ fontSize: '1.15rem' }}>What this build does not do yet</h3>
              </div>
              <ul className="bullets">
                {t.limitations!.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </section>
          ) : null}

          <section className="cs-section" id="code">
            <div className="cs-section__head">
              <span className="cs-section__num">Code</span>
              <h3 style={{ fontSize: '1.15rem' }}>Inspect the build</h3>
            </div>
            {project.repoUrl || project.liveDemoUrl ? (
              <div className="cluster" style={{ gap: '1.2rem', flexWrap: 'wrap' }}>
                {project.repoUrl ? (
                  <a href={project.repoUrl} target="_blank" rel="noreferrer" className="link-arrow">
                    {project.slug === 'skincare-retailer-lead-generation'
                      ? 'Workflow export, README and notes on GitHub'
                      : project.slug === 'backup-verification-workflow'
                        ? 'Python source, tests and notes on GitHub'
                        : 'Sanitised workflow export on GitHub'}
                    <ArrowRight width={13} height={13} />
                  </a>
                ) : null}
                {project.liveDemoUrl ? (
                  <a href={project.liveDemoUrl} target="_blank" rel="noreferrer" className="link-arrow">
                    Open the live demo
                    <ArrowRight width={13} height={13} />
                  </a>
                ) : null}
              </div>
            ) : (
              <p className="muted" style={{ fontSize: '0.92rem' }}>
                No public code for this build yet.
              </p>
            )}
          </section>

          {/* ─────── Related projects ─────── */}
          {related.length > 0 ? (
            <section style={{ marginTop: '2.8rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
              <div className="section-head" style={{ marginBottom: '1.5rem' }}>
                <span className="eyebrow">Related projects</span>
                <h3 style={{ fontSize: '1.15rem', margin: 0 }}>You might also want to read</h3>
              </div>
              <div className="project-grid">
                {related.map((r) => (
                  <ProjectCard key={r.slug} project={r} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </section>
    </article>
  )
}