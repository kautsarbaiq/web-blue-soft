import { InlineSvg } from '@/components/common/InlineSvg'
import { StatCounter } from '@/components/common/StatCounter'
import { siteIcons } from '@/assets/icons/siteIcons'

const stats = [
  { icon: siteIcons['csRibbon.projects'], to: 25, suffix: '+', label: 'Projects Delivered' },
  { icon: siteIcons['csRibbon.engineers'], to: 8, suffix: '+', label: 'Expert Engineers' },
  { icon: siteIcons['csRibbon.experience'], to: 15, suffix: '+', label: 'Years of Experience' },
  { icon: siteIcons['csRibbon.satisfaction'], to: 9, suffix: '/10', label: 'Client Satisfaction' },
]

export function CaseStudiesRibbon() {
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
