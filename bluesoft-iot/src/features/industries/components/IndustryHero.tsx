import { Link } from 'react-router-dom'
import { siteIcons } from '@/assets/icons/siteIcons'
import { InlineSvg } from '@/components/common/InlineSvg'
import { getIndustryRegistryEntry } from '../registry'
import type { IndustryData } from '../types/industry.types'

interface IndustryHeroProps {
  data: IndustryData
}

export function IndustryHero({ data }: IndustryHeroProps) {
  const breadcrumbLabel = getIndustryRegistryEntry(data.slug)?.label ?? data.heroTag

  return (
    <section className="phero">
      <span className="blob b1" />
      <span className="blob b2" />
      <div className="wrap">
        <div>
          <nav className="crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <InlineSvg className="ic" {...siteIcons['nav.chevron']} />
            <Link to="/#services">Industries</Link>
            <InlineSvg className="ic" {...siteIcons['nav.chevron']} />
            <b>{breadcrumbLabel}</b>
          </nav>
          <span className="tag">
            <InlineSvg className="ic" {...data.heroIcon} /> {data.heroTag}
          </span>
          <h1>
            {data.heroTitlePrefix}
            <em>{data.heroTitleEm}</em>
          </h1>
          <p>{data.heroLede}</p>
          <div className="cta">
            <Link to="/contact" className="btn btn-a">
              Get a Free Consultation <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
            </Link>
            <a href="#modules" className="btn btn-o">
              Explore Solutions
            </a>
          </div>
        </div>
        <div className="art">
          <div className="ind-art">
            <div className="ind-art-top">
              <span className="ind-art-dot r" />
              <span className="ind-art-dot y" />
              <span className="ind-art-dot g" />
            </div>
            <div className="ind-art-badge">
              <InlineSvg className="ic" {...data.heroIcon} />
            </div>
            <div className="ind-art-chips">
              {data.modules.slice(0, 3).map((item) => (
                <div className="ind-art-chip" key={item.title}>
                  <InlineSvg className="ic" {...item.icon} />
                  <span>{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
