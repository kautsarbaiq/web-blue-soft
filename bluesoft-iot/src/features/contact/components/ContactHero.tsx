import { Link } from 'react-router-dom'
import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'

export function ContactHero() {
  return (
    <section className="phero">
      <span className="blob b1" />
      <span className="blob b2" />
      <div className="wrap">
        <div>
          <nav className="crumbs rv" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <InlineSvg className="ic" {...siteIcons['contact.breadcrumbChevron']} />
            <Link to="/about">Company</Link>
            <InlineSvg className="ic" {...siteIcons['contact.breadcrumbChevron']} />
            <b>Contact</b>
          </nav>
          <span className="tag rv">
            <i /> We reply within one business day
          </span>
          <h1 className="rv">
            Let&rsquo;s Build Something <em>Intelligent</em> Together
          </h1>
          <p className="rv">
            Tell us about your product, platform or idea. Our engineers and designers will come back with honest
            advice, a clear plan and a realistic estimate.
          </p>
        </div>
        <div className="art rv">
          <InlineSvg
            viewBox={siteIcons['contact.heroArt'].viewBox}
            icon={siteIcons['contact.heroArt'].icon}
            role="img"
            aria-label="Illustration of a message travelling between devices"
          />
        </div>
      </div>
    </section>
  )
}
