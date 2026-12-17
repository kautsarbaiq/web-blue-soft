import type { CSSProperties } from 'react'

const ROWS = [
  {
    title: 'IT Consultants & System Integrators',
    body: 'Extend your delivery capacity with AI, IoT and cloud specialists.',
    icon: <><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></>,
  },
  {
    title: 'Digital & Design Agencies',
    body: 'Offer intelligent features and platforms beyond websites and apps.',
    icon: <><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></>,
  },
  {
    title: 'Technology Vendors & ISVs',
    body: 'Integrate, bundle and build joint solutions for shared customers.',
    icon: <><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></>,
  },
  {
    title: 'Independent Advisors & Referrers',
    body: 'Turn your network and industry trust into rewarding introductions.',
    icon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  },
]

export function PartnerWhoShouldApply() {
  return (
    <section className="sec band" id="who">
      <div className="wrap">
        <div className="rv">
          <span className="eyebrow">Who Should Apply</span>
          <h2 className="title">Built for Teams That Share Our Standards</h2>
          <p className="lead">
            We work best with partners who care about their clients as much as we do and want to build long-term
            relationships rather than one-off deals.
          </p>
          <div className="feats">
            {ROWS.map((row) => (
              <div className="f" key={row.title}>
                <span className="ibox">
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {row.icon}
                  </svg>
                </span>
                <div>
                  <b>{row.title}</b>
                  <span>{row.body}</span>
                </div>
              </div>
            ))}
          </div>
          <a href="#apply" className="btn btn-a">
            Apply Now
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>

        <div className="art rv">
          <svg viewBox="0 0 600 480" xmlns="http://www.w3.org/2000/svg" className="scene sx" role="img" aria-label="Partner portal dashboard">
            <circle cx="470" cy="120" r="150" fill="var(--accent-hi)" opacity=".10" />
            <rect className="pn" x="60" y="50" width="480" height="370" rx="22" />
            <circle className="dr" cx="88" cy="76" r="5" />
            <circle className="dy" cx="106" cy="76" r="5" />
            <circle className="dg" cx="124" cy="76" r="5" />
            <text className="tx2" x="150" y="81" fontSize="14">
              Partner Portal
            </text>
            <line x1="60" y1="98" x2="540" y2="98" stroke="rgba(255,255,255,.14)" />
            <rect className="pn3" x="84" y="116" width="100" height="68" rx="14" />
            <text className="tx3" x="98" y="138" fontSize="11">
              Leads
            </text>
            <text className="tx" x="98" y="168" fontSize="22">
              24
            </text>
            <rect className="pn3" x="196" y="116" width="100" height="68" rx="14" />
            <text className="tx3" x="210" y="138" fontSize="11">
              Deals won
            </text>
            <text className="tx" x="210" y="168" fontSize="22">
              9
            </text>
            <rect className="pn3" x="308" y="116" width="100" height="68" rx="14" />
            <text className="tx3" x="322" y="138" fontSize="11">
              Payout
            </text>
            <text className="tx" x="322" y="168" fontSize="18">
              RM 18.4k
            </text>
            <rect className="pn3" x="420" y="116" width="100" height="68" rx="14" />
            <text className="tx3" x="434" y="138" fontSize="11">
              Tier
            </text>
            <text className="tx" x="434" y="168" fontSize="16">
              Reseller
            </text>
            <rect className="pn3" x="84" y="200" width="280" height="196" rx="16" />
            <text className="tx2" x="102" y="224" fontSize="12">
              Referral pipeline
            </text>
            <rect className="ac bb" x="106" y="330" width="28" height="48" rx="6" style={{ '--d': '0s' } as CSSProperties} />
            <rect className="ac bb" x="148" y="306" width="28" height="72" rx="6" style={{ '--d': '.2s' } as CSSProperties} />
            <rect className="ac bb" x="190" y="318" width="28" height="60" rx="6" style={{ '--d': '.4s' } as CSSProperties} />
            <rect className="ac bb" x="232" y="280" width="28" height="98" rx="6" style={{ '--d': '.6s' } as CSSProperties} />
            <rect className="ac bb" x="274" y="290" width="28" height="88" rx="6" style={{ '--d': '.8s' } as CSSProperties} />
            <rect className="ac2 bb" x="316" y="250" width="28" height="128" rx="6" style={{ '--d': '1s' } as CSSProperties} />
            <path className="ln3 draw" d="M120 318 L162 294 L204 306 L246 268 L288 278 L330 238" />
            <rect className="pn3" x="380" y="200" width="140" height="58" rx="14" />
            <circle className="dg" cx="398" cy="229" r="5" />
            <text className="tx" x="412" y="226" fontSize="11">
              Lead registered
            </text>
            <text className="tx3" x="412" y="243" fontSize="10">
              Smart factory IoT
            </text>
            <rect className="pn3" x="380" y="270" width="140" height="58" rx="14" />
            <circle className="dy" cx="398" cy="299" r="5" />
            <text className="tx" x="412" y="296" fontSize="11">
              Proposal sent
            </text>
            <text className="tx3" x="412" y="313" fontSize="10">
              AI chatbot
            </text>
            <rect className="pn3" x="380" y="340" width="140" height="56" rx="14" />
            <circle className="dg" cx="398" cy="368" r="5" />
            <text className="tx" x="412" y="365" fontSize="11">
              Deal won
            </text>
            <text className="tx3" x="412" y="382" fontSize="10">
              Cloud migration
            </text>
            <g className="fl" style={{ '--d': '.5s' } as CSSProperties}>
              <rect className="chip" x="330" y="404" width="170" height="32" rx="16" />
              <circle className="dg" cx="350" cy="420" r="4" />
              <text className="tx2" x="362" y="424" fontSize="11">
                Commission paid
              </text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  )
}
