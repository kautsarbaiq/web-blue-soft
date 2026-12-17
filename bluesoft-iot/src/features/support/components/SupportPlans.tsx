interface Plan {
  name: string
  subtitle: string
  popular: boolean
  features: string[]
}

const plans: Plan[] = [
  {
    name: 'Standard',
    subtitle: 'Essential care for stable systems',
    popular: false,
    features: [
      'Email & ticket support',
      'Business-hours coverage (Mon – Fri)',
      'Response within 1 business day',
      'Bug fixes & security patches',
      'Monthly health summary',
    ],
  },
  {
    name: 'Business',
    subtitle: 'For products customers depend on',
    popular: true,
    features: [
      'Everything in Standard',
      'Extended hours coverage',
      'Response within 4 hours',
      'Phone & chat support',
      'Proactive monitoring & alerts',
      'Quarterly review call',
    ],
  },
  {
    name: 'Enterprise',
    subtitle: 'Mission-critical, always-on',
    popular: false,
    features: [
      'Everything in Business',
      '24/7 monitoring & on-call engineers',
      'Critical response within 1 hour',
      'Named technical lead',
      'Custom SLA & reporting',
      'Disaster-recovery drills',
    ],
  },
]

function CheckIcon() {
  return (
    <svg
      className="ic"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg
      className="ic"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

export function SupportPlans() {
  return (
    <section className="sec" id="plans">
      <div className="wrap center rv">
        <span className="eyebrow">Support Plans</span>
        <h2 className="title">Choose the level of care that fits</h2>
        <p className="lead">Transparent coverage tiers, so you always know who responds, how fast, and when.</p>
        <div className="plans" style={{ textAlign: 'left' }}>
          {plans.map((plan) => (
            <div className={`plan rv${plan.popular ? ' pop' : ''}`} key={plan.name}>
              {plan.popular && <span className="tagp">Most popular</span>}
              <h3>{plan.name}</h3>
              <p className="sub">{plan.subtitle}</p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <CheckIcon />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="#ticket" className="btn btn-a">
                Choose plan <ArrowIcon />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
