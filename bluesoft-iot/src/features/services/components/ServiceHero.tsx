import { Link } from 'react-router-dom'
import { siteIcons } from '@/assets/icons/siteIcons'
import { InlineSvg } from '@/components/common/InlineSvg'
import type { ServiceData } from '../types/service.types'

interface ServiceHeroProps {
  data: ServiceData
}

export function ServiceHero({ data }: ServiceHeroProps) {
  return (
    <section className="phero">
      <span className="blob b1" />
      <span className="blob b2" />
      <div className="wrap">
        <div>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <InlineSvg className="ic" {...siteIcons['nav.chevron']} />
            <Link to="/#services">Services</Link>
            <InlineSvg className="ic" {...siteIcons['nav.chevron']} />
            <b>{data.heroTag}</b>
          </nav>
          <span className="tag">
            <i /> {data.heroTag}
          </span>
          <h1>
            {data.heroTitlePrefix}
            <em>{data.heroTitleEm}</em>
          </h1>
          <p>{data.heroLede}</p>
          <div className="cta">
            <Link to="/contact" className="btn btn-a">
              Start a Project <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
            </Link>
            <a href="#offer" className="btn btn-o">
              What We Offer
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
