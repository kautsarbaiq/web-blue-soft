import { Link } from 'react-router-dom'
import { siteIcons } from '@/assets/icons/siteIcons'
import { InlineSvg } from '@/components/common/InlineSvg'
import { getServiceRegistryEntry } from '../registry'
import type { ServiceData } from '../types/service.types'

interface ServiceRelatedProps {
  data: ServiceData
}

export function ServiceRelated({ data }: ServiceRelatedProps) {
  const related = data.relatedSlugs.map((slug) => getServiceRegistryEntry(slug)).filter((entry): entry is NonNullable<typeof entry> => Boolean(entry))

  return (
    <section className="sec alt rel" id="related">
      <div className="wrap center">
        <span className="eyebrow">Related Services</span>
        <h2 className="title">Explore More of What We Do</h2>
        <p className="lead">Our services work best together — here are the closest matches to this one.</p>
        <div className="cards" style={{ textAlign: 'left' }}>
          {related.map((entry, index) => (
            <Link to={entry.path} className="card rv" style={{ display: 'block' }} key={entry.slug}>
              <span className="num">{String(index + 1).padStart(2, '0')}</span>
              <h3>{entry.label}</h3>
              <span className="more">
                Learn more <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
