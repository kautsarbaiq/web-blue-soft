import { Link } from 'react-router-dom'
import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'

export function CaseStudiesHero() {
  return (
    <section className="phero">
      <span className="blob b1" />
      <span className="blob b2" />
      <div className="wrap">
        <div>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <InlineSvg className="ic" {...siteIcons['csHero.breadcrumbChevron']} />
            <Link to="/about">Company</Link>
            <InlineSvg className="ic" {...siteIcons['csHero.breadcrumbChevron']} />
            <span>Case Studies</span>
          </nav>
          <span className="tag">
            <i /> Proven Results Across Industries
          </span>
          <h1>
            Case Studies That Turn <em>Technology into Outcomes</em>
          </h1>
          <p className="sub">
            Explore how Bluesoft IoT helps organisations automate operations, unlock their data and deliver
            connected, intelligent products &mdash; with measurable results.
          </p>
          <div className="cta">
            <a href="#stories" className="btn btn-a">
              Explore Our Work <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
            </a>
            <Link to="/contact" className="btn btn-o">
              Start Your Project
            </Link>
          </div>
        </div>
        <div className="art">
          <InlineSvg
            className="scene sx"
            viewBox={siteIcons['csHero.scene'].viewBox}
            icon={siteIcons['csHero.scene'].icon}
            role="img"
            aria-label="Dashboard showing growth metrics"
          />
        </div>
      </div>
    </section>
  )
}
