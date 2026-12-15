import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { site } from '../data/site'
import { HashLink } from './HashLink'
import { PageMeta } from './PageMeta'
import { ArrowRight, CloseIcon, MenuIcon } from './Icons'

const DESKTOP_BREAKPOINT = 1101

function useScrolled(threshold = 12) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])
  return scrolled
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= DESKTOP_BREAKPOINT : true,
  )
  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= DESKTOP_BREAKPOINT)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return isDesktop
}

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const scrolled = useScrolled()
  const isDesktop = useIsDesktop()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  // Close mobile menu when crossing back above the desktop breakpoint.
  useEffect(() => {
    if (isDesktop) setOpen(false)
  }, [isDesktop])

  // Escape closes the panel.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const cta = site.ctas.primary as { label: string; href: string; external?: boolean }
  const closeMenu = () => setOpen(false)

  // site.nav already starts with Home, so the mobile list mirrors it directly.
  const mobileLinks = site.nav

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="shell site-header__inner">
          <Link to="/" className="wordmark" aria-label={`${site.wordmark}: home`}>
            <span className="wordmark__name">{site.wordmark}</span>
          </Link>

          <nav
            id="primary-nav"
            className="nav"
            aria-label="Primary"
          >
            {site.nav.map((item) => {
              const isAnchor = item.href.startsWith('/#') || item.href.startsWith('#')
              if (isAnchor) {
                return (
                  <HashLink key={item.label} to={item.href} className="nav__link">
                    {item.label}
                  </HashLink>
                )
              }
              return (
                <NavLink
                  key={item.label}
                  to={item.href}
                  end={item.href === '/projects' ? false : true}
                  className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}
                >
                  {item.label}
                </NavLink>
              )
            })}
          </nav>

          <div className="nav__cta">
            <a className="nav__ext" href={site.contact.github.href} target="_blank" rel="noreferrer">GitHub</a>
            {site.contact.resume.href ? (
              <a className="nav__ext" href={site.contact.resume.href} target="_blank" rel="noreferrer">Resume</a>
            ) : null}
            {cta.external ? (
              <a
                className="btn btn--primary btn--small nav-cta-btn"
                href={cta.href}
                target="_blank"
                rel="noreferrer"
              >
                {cta.label}
                <ArrowRight width={12} height={12} />
              </a>
            ) : (
              <Link className="btn btn--primary btn--small nav-cta-btn" to={cta.href}>
                {cta.label}
                <ArrowRight width={12} height={12} />
              </Link>
            )}
          </div>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={(e) => { e.stopPropagation(); setOpen((v) => !v) }}
          >
            {open ? <CloseIcon width={22} height={22} /> : <MenuIcon width={22} height={22} />}
          </button>
        </div>

        {/* Compact dropdown aligned under the hamburger. */}
        <div
          id="mobile-nav-panel"
          className={`mobile-nav ${open ? 'mobile-nav--open' : ''}`}
          role="dialog"
          aria-modal={false}
          aria-label="Site navigation"
          hidden={!open}
          onClick={(e) => e.stopPropagation()}
        >
          <nav aria-label="Mobile">
            <ul className="mobile-nav__list">
              {mobileLinks.map((item, i) => {
                const isAnchor = item.href.startsWith('/#') || item.href.startsWith('#')
                const isHomeLink = item.href === '/'
                const style = { '--i': i } as React.CSSProperties
                const num = String(i + 1).padStart(2, '0')
                if (isAnchor) {
                  return (
                    <li key={item.label} style={style}>
                      <HashLink to={item.href} className="mobile-nav__link" onClick={closeMenu}>
                        <span className="mobile-nav__num">{num}</span>
                        <span>{item.label}</span>
                      </HashLink>
                    </li>
                  )
                }
                return (
                  <li key={item.label} style={style}>
                    <NavLink
                      to={item.href}
                      end={isHomeLink}
                      className="mobile-nav__link"
                      onClick={closeMenu}
                    >
                      <span className="mobile-nav__num">{num}</span>
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                )
              })}
            </ul>
            <div className="mobile-nav__extra">
              <a href={site.contact.github.href} target="_blank" rel="noreferrer" onClick={closeMenu}>
                GitHub
              </a>
              {site.contact.resume.href ? (
                <a href={site.contact.resume.href} target="_blank" rel="noreferrer" onClick={closeMenu}>
                  Resume
                </a>
              ) : null}
            </div>
            <div className="mobile-nav__cta">
              {cta.external ? (
                <a
                  className="btn btn--primary btn--block"
                  href={cta.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={closeMenu}
                >
                  {cta.label}
                  <ArrowRight width={14} height={14} />
                </a>
              ) : (
                <Link className="btn btn--primary btn--block" to={cta.href} onClick={closeMenu}>
                  {cta.label}
                  <ArrowRight width={14} height={14} />
                </Link>
              )}
            </div>
          </nav>
        </div>
      </header>

      {/* Backdrop to catch outside clicks. */}
      {open ? <div className="mobile-nav-backdrop" onClick={closeMenu} aria-hidden="true" /> : null}
    </>
  )
}

function Footer() {
  const { contact } = site

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="section--tight" style={{ padding: 0 }}>
          <div className="section-head" style={{ marginBottom: '1.6rem' }}>
            <h2 style={{ fontSize: 'clamp(1.5rem, 1.15rem + 1.7vw, 2.1rem)' }}>
              Have a process you'd like to improve?
            </h2>
            <p className="lede" style={{ marginTop: '0.6rem', maxWidth: '56ch' }}>
              I build automation systems for e-commerce and online businesses. Let's talk about what
              you're trying to solve.
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <a className="btn btn--primary" href={contact.email.draftHref ?? contact.email.href}>
              Email me
              <ArrowRight width={15} height={15} />
            </a>
            <p className="faint" style={{ fontSize: '0.8rem', margin: '0.55rem 0 0' }}>
              Opens your email app with a short template to fill in.
            </p>
          </div>

          <div className="cluster" style={{ gap: '1.4rem', flexWrap: 'wrap', paddingBottom: '2rem' }}>
            <a className="link-arrow" href={contact.email.href}>
              {contact.email.detail ?? contact.email.label}
            </a>
            {contact.linkedin.href ? (
              <a className="link-arrow" href={contact.linkedin.href} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            ) : null}
            {contact.github.href ? (
              <a className="link-arrow" href={contact.github.href} target="_blank" rel="noreferrer">
                GitHub
              </a>
            ) : null}
            {/* Renders only when a real resume file exists; never a placeholder URL. */}
            {contact.resume.href ? (
              <a className="link-arrow" href={contact.resume.href} target="_blank" rel="noreferrer">
                Resume
              </a>
            ) : null}
          </div>

          <hr className="divider" />

          <div
            className="cluster"
            style={{ gap: '1.4rem', flexWrap: 'wrap', paddingTop: '1.6rem' }}
          >
            <Link to="/projects" className="faint">Projects</Link>
            <Link to="/tools" className="faint">Tools</Link>
            <Link to="/simulators" className="faint">Simulators</Link>
            <Link to="/calculator" className="faint">Calculator</Link>
          </div>

          <hr className="divider" />

          <p className="faint mono" style={{ fontSize: '0.72rem', paddingTop: '1.6rem', paddingBottom: '0.5rem' }}>
            {site.name} · AI Automation Engineer · {site.location}
          </p>
        </div>
      </div>
    </footer>
  )
}

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const scrollToHash = () => {
      if (!window.location.hash) return
      let id: string
      try { id = decodeURIComponent(window.location.hash.slice(1)) } catch { return }
      window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }

    if (hash) scrollToHash()
    else window.scrollTo({ top: 0 })

    window.addEventListener('hashchange', scrollToHash)
    return () => window.removeEventListener('hashchange', scrollToHash)
  }, [pathname, hash])
  return null
}

export function Layout() {
  return (
    <>
      <ScrollManager />
      <PageMeta />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
