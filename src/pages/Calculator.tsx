import { Link } from 'react-router-dom'
import { ROICalculator } from '../components/ROICalculator'
import { ArrowRight } from '../components/Icons'

/**
 * Dedicated page for the ROI calculator (moved off the homepage).
 * The calculator itself is unchanged: pure client-side math, no network
 * calls, its own disclaimer and cost/revenue/risk separation.
 */
export function Calculator() {
  return (
    <>
      <section className="cs-hero">
        <div className="shell">
          <div className="cs-hero__top">
            <Link to="/" className="link-arrow" style={{ fontSize: '0.84rem' }}>
              <ArrowRight width={13} height={13} style={{ transform: 'rotate(180deg)' }} />
              Home
            </Link>
            <span className="eyebrow">Planning tool</span>
            <h1 className="cs-hero__title">Estimate what automating a process could be worth</h1>
            <p className="lede" style={{ marginTop: '0.4rem', maxWidth: '72ch' }}>
              Enter your own numbers and the calculator works through them in your browser. The results
              are estimates from your inputs, not guaranteed savings and not measured results from
              earlier builds. No data leaves this page.
            </p>
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: 'clamp(4rem, 3rem + 4vw, 7rem)' }}>
        <div className="shell">
          <ROICalculator />
        </div>
      </section>
    </>
  )
}