import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import { toolDisplayName } from '../data/tools'
import { ArrowRight } from './Icons'
import { ImageLightbox } from './ImageLightbox'

/**
 * Project card. Five elements only, per the content spec:
 *   business title, business problem, what the system does,
 *   technologies as plain text (3-5), and links to the case study and code.
 *
 * No status badges, no category or timeline chips. Honest status lives in
 * plain sentences inside the case study (project.statusNote).
 */
export function ProjectCard({ project }: { project: Project }) {
  const tech = project.tools.slice(0, 5).map(toolDisplayName).join(' · ')
  const [zoomOpen, setZoomOpen] = useState(false)

  return (
    <article className="project-card project-card--text">
      {project.cover ? (
        <>
          <button
            type="button"
            className="project-card__cover"
            onClick={() => setZoomOpen(true)}
            aria-label={`Open a zoomable view of the ${project.name} workflow diagram`}
          >
            <img src={project.cover.image} alt={project.cover.alt} loading="lazy" decoding="async" />
          </button>
          <ImageLightbox
            open={zoomOpen}
            onClose={() => setZoomOpen(false)}
            src={project.cover.image}
            alt={project.cover.alt}
            label={`${project.name} workflow diagram`}
          />
        </>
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
        </div>
      </div>
    </article>
  )
}