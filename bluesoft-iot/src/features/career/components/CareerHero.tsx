import { emailHref } from '@/config/company'
import { Link } from 'react-router-dom'
import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'

export function CareerHero() {
  return (
    <section className="phero">
      <span className="blob b1" />
      <span className="blob b2" />
      <div className="wrap">
        <div>
          <div className="crumbs rv">
            <Link to="/">Home</Link>
            <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
            <b>Careers</b>
          </div>
          <span className="tag rv">
            <i /> Join Bluesoft IoT
          </span>
          <h1 className="rv">
            Build the <em>Future</em> of AI, IoT &amp; Software With Us
          </h1>
          <p className="rv">
            We&rsquo;re a small, senior team solving real problems for clients across the region. If you enjoy owning
            your work and learning fast, we&rsquo;d love to hear from you.
          </p>
          <div className="cta rv">
            <a href="#openings" className="btn btn-a">
              View Open Roles <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
            </a>
            <a href={`${emailHref}?subject=General%20Application`} className="btn btn-o">
              Send Your Resume
            </a>
          </div>
        </div>
        <div className="art rv">
          <InlineSvg
            viewBox={siteIcons['about.heroArt'].viewBox}
            icon={siteIcons['about.heroArt'].icon}
            role="img"
            aria-label="Illustration of Bluesoft's engineering, AI, IoT and cloud teams"
          />
        </div>
      </div>
    </section>
  )
}
