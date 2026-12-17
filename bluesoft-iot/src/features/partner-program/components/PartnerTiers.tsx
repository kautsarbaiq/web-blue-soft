export type PartnerTierName = 'Referral Partner' | 'Reseller Partner' | 'Strategic Partner'

interface PartnerTiersProps {
  onApply: (tier: PartnerTierName) => void
}

const CHECK = (
  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

const ARROW = (
  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
)

export function PartnerTiers({ onApply }: PartnerTiersProps) {
  return (
    <section className="sec alt" id="tiers">
      <div className="wrap center">
        <span className="eyebrow">Partner Tiers</span>
        <h2 className="title">A Partnership Model That Fits How You Work</h2>
        <p className="lead">
          Start by introducing opportunities, or go all the way to joint solutions and white-label delivery. You can
          move up as the relationship grows.
        </p>
        <div className="tiers">
          <article className="tier rv">
            <span className="tn">Tier 01</span>
            <h3>Referral Partner</h3>
            <p className="d">For consultants and advisors who want to introduce clients without taking on delivery.</p>
            <div className="pr">
              <b>Up to 10%</b>
              <span>of project value</span>
            </div>
            <ul>
              <li>{CHECK} Lead and deal registration</li>
              <li>{CHECK} Partner portal access</li>
              <li>{CHECK} Co-branded intro deck</li>
              <li>{CHECK} Quarterly commission payouts</li>
            </ul>
            <a href="#apply" className="btn" onClick={() => onApply('Referral Partner')}>
              Apply as Referral {ARROW}
            </a>
          </article>

          <article className="tier pop rv">
            <span className="flag">Most Popular</span>
            <span className="tn">Tier 02</span>
            <h3>Reseller Partner</h3>
            <p className="d">For agencies and IT firms that want to co-sell our services with their own offering.</p>
            <div className="pr">
              <b>Up to 15%</b>
              <span>of project value</span>
            </div>
            <ul>
              <li>{CHECK} Everything in Referral</li>
              <li>{CHECK} Solution architect co-selling</li>
              <li>{CHECK} Sales and technical training</li>
              <li>{CHECK} Joint marketing and case studies</li>
              <li>{CHECK} Dedicated partner manager</li>
            </ul>
            <a href="#apply" className="btn" onClick={() => onApply('Reseller Partner')}>
              Apply as Reseller {ARROW}
            </a>
          </article>

          <article className="tier rv">
            <span className="tn">Tier 03</span>
            <h3>Strategic Partner</h3>
            <p className="d">For technology firms and integrators building joint solutions and delivering together.</p>
            <div className="pr">
              <b>Custom</b>
              <span>per engagement</span>
            </div>
            <ul>
              <li>{CHECK} Everything in Reseller</li>
              <li>{CHECK} Joint solution development</li>
              <li>{CHECK} White-label delivery options</li>
              <li>{CHECK} Executive sponsor on both sides</li>
              <li>{CHECK} Joint go-to-market planning</li>
            </ul>
            <a href="#apply" className="btn" onClick={() => onApply('Strategic Partner')}>
              Talk to Us {ARROW}
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
