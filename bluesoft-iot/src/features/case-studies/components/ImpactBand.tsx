import { InlineSvg } from '@/components/common/InlineSvg'
import { StatCounter } from '@/components/common/StatCounter'
import { siteIcons } from '@/assets/icons/siteIcons'

const metrics = [
  { icon: siteIcons['csImpact.growth'], to: 35, suffix: '%', label: 'Average operating cost reduction' },
  { icon: siteIcons['csImpact.speed'], to: 3, suffix: '×', label: 'Faster delivery cycles with DevOps' },
  { icon: siteIcons['csImpact.uptime'], to: 99, suffix: '.9%', label: 'Typical uptime on managed platforms' },
  { icon: siteIcons['csImpact.reach'], to: 10, suffix: '+', label: 'Industries served across the region' },
]

export function ImpactBand() {
  return (
    <section className="sec impact" id="impact">
      <div className="wrap center">
        <span className="eyebrow">Our Impact</span>
        <h2 className="title">What Our Clients Gain Working With Us</h2>
        <p className="lead">Beyond shipping software, we focus on the business results that matter to your team.</p>
        <div className="mgrid">
          {metrics.map((metric) => (
            <div className="mx rv" key={metric.label}>
              <div className="ibox">
                <InlineSvg className="ic" {...metric.icon} />
              </div>
              <StatCounter to={metric.to} suffix={metric.suffix} />
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
