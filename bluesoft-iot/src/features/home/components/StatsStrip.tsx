import { StatCounter } from '@/components/common/StatCounter'

const stats = [
  { to: 25, suffix: '+', label: 'Projects delivered' },
  { to: 15, suffix: '+', label: 'Years of experience' },
  { to: 8, suffix: '+', label: 'Expert engineers' },
  { to: 9, suffix: '/10', label: 'Client satisfaction' },
]

export function StatsStrip() {
  return (
    <section className="home-stats" aria-label="BlueSoft IoT in numbers">
      <div className="wrap">
        {stats.map((stat) => (
          <div key={stat.label}>
            <StatCounter to={stat.to} suffix={stat.suffix} />
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
