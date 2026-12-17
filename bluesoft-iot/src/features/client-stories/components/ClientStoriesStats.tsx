import { StatCounter } from '@/components/common/StatCounter'

const stats = [
  { to: 17, suffix: '', label: 'Featured client stories' },
  { to: 17, suffix: '', label: 'Industries served' },
  { to: 9, suffix: '/10', label: 'Client satisfaction' },
  { to: 4, suffix: '', label: 'Phases in every engagement' },
]

export function ClientStoriesStats() {
  return (
    <section className="pstats">
      <div className="wrap">
        <div className="grid">
          {stats.map((stat) => (
            <div className="st" key={stat.label}>
              <StatCounter to={stat.to} suffix={stat.suffix} />
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
