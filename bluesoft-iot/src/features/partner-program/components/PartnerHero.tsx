import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'

export function PartnerHero() {
  return (
    <section className="hero phero">
      <span className="blob b1" />
      <span className="blob b2" />
      <div className="wrap pin">
        <div>
          <nav className="crumbs rv" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <Link to="/help-center">Resources</Link>
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
            <b>Partner Program</b>
          </nav>
          <span className="tag rv">
            <i />
            Bluesoft Partner Program
          </span>
          <h1 className="rv">
            Grow Faster by Partnering with <em>Bluesoft</em>
          </h1>
          <p className="rv">
            Join a partner network that pairs your client relationships with our AI, IoT and cloud engineering.
            Co-sell, refer or deliver together &mdash; and earn on every project we win.
          </p>
          <div className="cta rv">
            <a href="#apply" className="btn btn-a">
              Become a Partner
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <a href="#tiers" className="btn btn-o">
              Explore Partner Tiers
            </a>
          </div>
          <div className="trust rv">
            <span>
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Free to join
            </span>
            <span>
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Deal registration protection
            </span>
            <span>
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Dedicated partner manager
            </span>
          </div>
        </div>

        <div className="art rv">
          <svg
            viewBox="0 0 600 480"
            xmlns="http://www.w3.org/2000/svg"
            className="scene sx"
            role="img"
            aria-label="Network of partners connected to Bluesoft"
          >
            <defs>
              <radialGradient id="pg1">
                <stop offset="0" stopColor="var(--accent-hi)" stopOpacity=".9" />
                <stop offset="1" stopColor="var(--accent-hi)" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="300" cy="240" r="215" fill="url(#pg1)" opacity=".18" />
            <circle className="orbit" cx="300" cy="240" r="175" />
            <circle className="orbit" cx="300" cy="240" r="112" style={{ '--d': '-5s' } as CSSProperties} />
            <line className="dash" x1="300" y1="240" x2="120" y2="110" />
            <line className="dash" x1="300" y1="240" x2="480" y2="100" />
            <line className="dash" x1="300" y1="240" x2="70" y2="290" />
            <line className="dash" x1="300" y1="240" x2="530" y2="300" />
            <line className="dash" x1="300" y1="240" x2="190" y2="415" />
            <line className="dash" x1="300" y1="240" x2="420" y2="420" />
            <circle className="ring" cx="300" cy="240" r="62" style={{ '--d': '0s' } as CSSProperties} />
            <circle className="ring" cx="300" cy="240" r="62" style={{ '--d': '1.2s' } as CSSProperties} />
            <circle className="ac pulse" cx="300" cy="240" r="62" />
            <text className="wh2" x="300" y="236" textAnchor="middle" fontSize="15" fontWeight="800">
              BLUESOFT
            </text>
            <text className="wh2" x="300" y="256" textAnchor="middle" fontSize="9" letterSpacing="3" opacity=".8">
              PARTNER HUB
            </text>
            <g className="node" tabIndex={0}>
              <circle className="pn" cx="120" cy="110" r="40" />
              <text className="tx" x="120" y="115" textAnchor="middle" fontSize="13">
                Referral
              </text>
            </g>
            <g className="node" tabIndex={0}>
              <circle className="pn" cx="480" cy="100" r="40" />
              <text className="tx" x="480" y="105" textAnchor="middle" fontSize="13">
                Reseller
              </text>
            </g>
            <g className="node" tabIndex={0}>
              <circle className="pn" cx="70" cy="290" r="38" />
              <text className="tx" x="70" y="295" textAnchor="middle" fontSize="13">
                Agency
              </text>
            </g>
            <g className="node" tabIndex={0}>
              <circle className="pn" cx="530" cy="300" r="36" />
              <text className="tx" x="530" y="305" textAnchor="middle" fontSize="13">
                ISV
              </text>
            </g>
            <g className="node" tabIndex={0}>
              <circle className="pn" cx="190" cy="415" r="36" />
              <text className="tx" x="190" y="420" textAnchor="middle" fontSize="13">
                SI
              </text>
            </g>
            <g className="node" tabIndex={0}>
              <circle className="pn" cx="420" cy="420" r="38" />
              <text className="tx" x="420" y="425" textAnchor="middle" fontSize="13">
                MSP
              </text>
            </g>
            <g className="fl" style={{ '--d': '.3s' } as CSSProperties}>
              <rect className="chip" x="30" y="188" width="132" height="30" rx="15" />
              <circle className="dg" cx="48" cy="203" r="4" />
              <text className="tx2" x="60" y="207" fontSize="11">
                Deal protection
              </text>
            </g>
            <g className="fl" style={{ '--d': '1.1s' } as CSSProperties}>
              <rect className="chip" x="418" y="172" width="136" height="30" rx="15" />
              <circle className="dy" cx="436" cy="187" r="4" />
              <text className="tx2" x="448" y="191" fontSize="11">
                Revenue share
              </text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  )
}
