import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import { toolDisplayName } from '../data/tools'
import { ArrowRight } from './Icons'

/**
 * Project card. Five elements only, per the content spec:
 *   business title, business problem, what the system does,
 *   technologies as plain text (3-5), and links to the case study and code.
 *
 * Two optional additions, rendered only when present in the data:
 * a live-demo link in the footer, and an expandable "Assessment feedback"
 * block (mentor assessment of an internship project — labelled as
 * assessment feedback, never as a testimonial).
 *
 * No status badges, no category or timeline chips. Honest status lives in
 * plain sentences inside the case study (project.statusNote).
 */
export function ProjectCard({ project }: { project: Project }) {
  const tech = project.tools.slice(0, 5).map(toolDisplayName).join(' · ')

  return (
    <article className="project-card project-card--text">
      {project.cover ? (
        /* The cover navigates to the case study, like the rest of the card.
           The zoomable viewer lives on the case-study page only, where the
           diagram is tapped deliberately. */
        <Link
          to={`/projects/${project.slug}`}
          className="project-card__cover"
          aria-label={`Read the ${project.name} case study`}
        >
          <img src={project.cover.image} alt={project.cover.alt} loading="lazy" decoding="async" />
        </Link>
      ) : null}

      <div className="project-card__body">
        <h3 className="project-card__title">
          <Link to={`/projects/${project.slug}`}>{project.cardTitle ?? project.name}</Link>
        </h3>

        {project.cardProblem ? (
          <p className="project-card__block">
            <span className="project-card__label">The problem</span>
            <span>{project.cardProblem}</span>
          </p>
        ) : (
          <p className="project-card__desc">{project.tagline}</p>
        )}

        {project.cardSolution ? (
          <p className="project-card__block">
            <span className="project-card__label">What the system does</span>
            <span>{project.cardSolution}</span>
          </p>
        ) : null}

        <p className="project-card__tech mono">{tech}</p>

        {project.assessmentFeedback ? (
          <details className="project-card__feedback">
            <summary className="project-card__feedback-summary">
              <span className="project-card__label">Assessment feedback</span>
              <span className="project-card__feedback-toggle" aria-hidden="true">+</span>
            </summary>
            <div className="project-card__feedback-body">
              <blockquote className="assessment-feedback__quote">
                <p>“{project.assessmentFeedback.quote}”</p>
              </blockquote>
              <p className="assessment-feedback__meta">
                {project.assessmentFeedback.attribution} · Assessment rating:{' '}
                {project.assessmentFeedback.rating} · {project.assessmentFeedback.date}
              </p>
            </div>
          </details>
        ) : null}

        <div className="project-card__foot">
          <Link to={`/projects/${project.slug}`} className="link-arrow">
            Read the case study
            <ArrowRight width={12} height={12} />
          </Link>
          {project.repoUrl ? (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="link-arrow">
              View code
              <ArrowRight width={12} height={12} />
            </a>
          ) : null}
          {project.liveDemoUrl ? (
            <a href={project.liveDemoUrl} target="_blank" rel="noreferrer" className="link-arrow">
              Live demo
              <ArrowRight width={12} height={12} />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}