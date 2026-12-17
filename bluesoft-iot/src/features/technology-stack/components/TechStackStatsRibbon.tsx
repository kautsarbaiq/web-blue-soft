import { StatCounter } from '@/components/common/StatCounter'

const STATS = [
  { to: 33, label: 'Systems & Apps Listed', icon: <polyline points="20 6 9 17 4 12" /> },
  { to: 22, label: '.NET Projects', icon: <><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></> },
  { to: 5, label: 'Node.js / React Projects', icon: <><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></> },
  { to: 4, label: 'Java Spring Boot Projects', icon: <><rect x="2" y="3" width="20" height="8" rx="2" /><rect x="2" y="13" width="20" height="8" rx="2" /><line x1="6" y1="7" x2="6.01" y2="7" /><line x1="6" y1="17" x2="6.01" y2="17" /></> },
]

export function TechStackStatsRibbon() {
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
                <StatCounter to={stat.to} />
                <span>{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
