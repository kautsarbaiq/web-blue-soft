import { StatCounter } from '@/components/common/StatCounter'

const STATS = [
  { to: 15, suffix: '%', label: 'Up to Revenue Share', icon: <><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></> },
  { to: 48, suffix: 'h', label: 'Deal Registration Reply', icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></> },
  { to: 3, suffix: '', label: 'Partnership Tiers', icon: <><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></> },
  { to: 30, suffix: '+', label: 'Technologies Covered', icon: <><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></> },
]

export function PartnerStatsRibbon() {
  return (
    <section className="ribbon">
      <div className="wrap">
        <div className="grid">
          {STATS.map((stat) => (
            <div className="st" key={stat.label}>
              <div className="ibox">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {stat.icon}
                </svg>
              </div>
              <div>
                <StatCounter to={stat.to} suffix={stat.suffix} />
                <span>{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
