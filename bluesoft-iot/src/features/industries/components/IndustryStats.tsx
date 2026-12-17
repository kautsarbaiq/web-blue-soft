import { siteIcons } from '@/assets/icons/siteIcons'
import { InlineSvg } from '@/components/common/InlineSvg'
import { StatCounter } from '@/components/common/StatCounter'
import type { IndustryStat } from '../types/industry.types'

interface IndustryStatsProps {
  stats: IndustryStat[]
}

const STAT_ICONS = [siteIcons['ribbon.projects'], siteIcons['ribbon.engineers'], siteIcons['ribbon.experience'], siteIcons['ribbon.satisfaction']]

export function IndustryStats({ stats }: IndustryStatsProps) {
  return (
    <section className="ribbon">
      <div className="wrap">
        <div className="grid">
          {stats.map((stat, index) => (
            <div className="st" key={stat.label}>
              <div className="ibox">
                <InlineSvg className="ic" {...STAT_ICONS[index % STAT_ICONS.length]} />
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
