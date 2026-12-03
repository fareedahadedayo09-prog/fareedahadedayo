import { Link } from 'react-router-dom'
import { ArrowRight, CheckIcon } from '../components/Icons'
import { documentationRules, privacyFooter, privacyPrinciples } from '../data/content'

/**
 * Dedicated page for the working principles (moved off the homepage).
 * Content lives in src/data/content.ts: privacyPrinciples, privacyFooter and
 * documentationRules.
 */
export function Principles() {
  return (
    <>
      <section className="cs-hero">
        <div className="shell">
          <div className="cs-hero__top">
            <Link to="/" className="link-arrow" style={{ fontSize: '0.84rem' }}>
              <ArrowRight width={13} height={13} style={{ transform: 'rotate(180deg)' }} />
              Home
            </Link>
            <span className="eyebrow">Principles</span>
            <h1 className="cs-hero__title">Working principles, applied per build</h1>
            <p className="lede" style={{ marginTop: '0.4rem', maxWidth: '72ch' }}>
              The rules I hold every automation to, and the documentation standard I hold my work to.
            </p>
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: 'clamp(4rem, 3rem + 4vw, 7rem)' }}>
        <div className="shell shell-narrow">
          <div className="card card--featured" style={{ padding: '1.3rem 1.4rem', marginBottom: '2.2rem' }}>
            <div className="cluster" style={{ gap: '0.6rem', marginBottom: '0.8rem' }}>
              <CheckIcon width={18} height={18} style={{ color: 'var(--accent)' }} />
              <h2 style={{ margin: 0, fontSize: '1.05rem' }}>How I document work</h2>
            </div>
            <ul className="stack-sm">
              {documentationRules.map((item) => (
                <li key={item} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                  <CheckIcon width={15} height={15} style={{ flex: 'none', marginTop: '0.28rem', color: 'var(--accent)' }} />
                  <span className="muted" style={{ fontSize: '0.9rem' }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="stack" style={{ gap: '1.1rem' }}>
            {privacyPrinciples.map((principle, i) => (
              <article className="card principle-card" key={principle.title} style={{ padding: '1.2rem 1.3rem' }}>
                <span className="principle-card__num mono">{String(i + 1).padStart(2, '0')}</span>
                <h3 style={{ fontSize: '1rem', margin: '0.3rem 0 0.45rem' }}>{principle.title}</h3>
                <p className="muted" style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>{principle.body}</p>
              </article>
            ))}
          </div>

          <p className="faint" style={{ fontSize: '0.85rem', marginTop: '1.8rem', lineHeight: 1.7 }}>
            {privacyFooter}
          </p>
        </div>
      </section>
    </>
  )
}