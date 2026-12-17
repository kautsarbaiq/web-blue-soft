import { Link } from 'react-router-dom'
import { InlineSvg } from '@/components/common/InlineSvg'
import { getIndustryRegistryEntry, industryRegistry } from '../registry'
import type { IndustryData } from '../types/industry.types'

interface IndustryRelatedProps {
  data: IndustryData
}

export function IndustryRelated({ data }: IndustryRelatedProps) {
  const related = data.relatedSlugs.map((slug) => getIndustryRegistryEntry(slug)).filter((entry): entry is NonNullable<typeof entry> => Boolean(entry))

  return (
    <section className="sec alt" id="related">
      <div className="wrap center">
        <span className="eyebrow">Explore More</span>
        <h2 className="title">Related Industry Solutions</h2>
        <p className="lead">Many projects span more than one domain — explore other areas where we work.</p>
        <div className="rel">
          {related.map((entry) => (
            <Link to={entry.path} className="rv" key={entry.slug}>
              <span className="ibox">
                <InlineSvg className="ic" {...entry.icon} />
              </span>
              <div>
                <b>{entry.label}</b>
                <span className="s">{entry.label}</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="ind-all">
          {industryRegistry.map((entry) => (
            <Link to={entry.path} className={entry.slug === data.slug ? 'cur' : undefined} key={entry.slug}>
              {entry.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
