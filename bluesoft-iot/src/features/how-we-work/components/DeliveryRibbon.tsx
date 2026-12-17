import { InlineSvg } from '@/components/common/InlineSvg'
import { StatCounter } from '@/components/common/StatCounter'
import { hwwIcons } from '../icons'

const stats = [
  { icon: hwwIcons.layers, to: 6, suffix: '', label: 'Delivery Phases' },
  { icon: hwwIcons.calendar, to: 2, suffix: ' wk', label: 'Sprint Cycle' },
  { icon: hwwIcons.message, to: 24, suffix: 'h', label: 'Response Time' },
  { icon: hwwIcons.lock, to: 100, suffix: '%', label: 'Client IP Ownership' },
]

export function DeliveryRibbon() {
  return (
    <section className="ribbon">
      <div className="wrap">
        <div className="grid">
          {stats.map((stat) => (
            <div className="st" key={stat.label}>
              <div className="ibox">
                <InlineSvg className="ic" {...stat.icon} />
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
