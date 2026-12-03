import { Link } from 'react-router-dom'
import { ArrowRight } from '../components/Icons'
import { ToolLogo } from '../components/ToolLogo'
import { familiarToolNames, projectToolStack } from '../data/tools'

export function ToolsEcosystem() {
  return (
    <>
      <section className="cs-hero">
        <div className="shell">
          <div className="cs-hero__top">
            <Link to="/" className="link-arrow" style={{ fontSize: '0.84rem' }}>
              <ArrowRight width={13} height={13} style={{ transform: 'rotate(180deg)' }} />
              Home
            </Link>
            <span className="eyebrow">Tools &amp; Technologies</span>
            <h1 className="cs-hero__title">The stack I build with</h1>
            <p className="lede" style={{ marginTop: '0.4rem', maxWidth: '72ch' }}>
              The tools behind the projects on this site, and other tools I am familiar with.
              I keep the two lists separate so nothing here overstates what I have actually built with.
            </p>
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: 'clamp(4rem, 3rem + 4vw, 7rem)' }}>
        <div className="shell">
          <div className="stack" style={{ gap: 'clamp(2.2rem, 1.6rem + 2vw, 3.2rem)' }}>
            <div className="toolgroup">
              <div className="toolgroup__head">
                <h2 className="toolgroup__title">Used in my documented projects</h2>
                <span className="toolgroup__rule" aria-hidden="true" />
              </div>
              <div className="stack" style={{ gap: '1.6rem', marginTop: '1.2rem' }}>
                {projectToolStack.map((group) => (
                  <div key={group.title}>
                    <h3 className="mono" style={{ fontSize: '0.74rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.7rem' }}>
                      {group.title}
                    </h3>
                    <ul className="toollogogrid" role="list">
                      {group.tools.map((tool) => (
                        <li key={tool.name} className="toollogo">
                          <ToolLogo logo={tool.logo} name={tool.name} size={40} />
                          <span className="toollogo__name">{tool.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="toolgroup">
              <div className="toolgroup__head">
                <h2 className="toolgroup__title">Other tools I am familiar with</h2>
                <span className="toolgroup__rule" aria-hidden="true" />
              </div>
              <p className="muted" style={{ fontSize: '0.92rem', maxWidth: '68ch', marginBottom: '1rem' }}>
                I know these tools and can work with them, but none of them powers a documented build
                on this site, so I am not listing them as project experience.
              </p>
              <ul className="cluster" role="list" style={{ gap: '0.5rem 1.4rem', flexWrap: 'wrap', padding: 0, margin: 0, listStyle: 'none' }}>
                {familiarToolNames.map((name) => (
                  <li key={name} className="faint" style={{ fontSize: '0.9rem' }}>{name}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="notice" style={{ marginTop: '2.5rem' }}>
            <strong>Brand marks.</strong> Product logos belong to their respective owners and are shown
            only to identify the tools; concepts without an official logo get a simple neutral mark.
          </div>
        </div>
      </section>
    </>
  )
}