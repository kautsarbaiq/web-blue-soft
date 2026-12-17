import { Link } from 'react-router-dom'
import { InlineSvg } from '@/components/common/InlineSvg'
import { SplitText } from '@/components/common/SplitText'
import { siteIcons } from '@/assets/icons/siteIcons'

export function AboutHero() {
  return (
    <section className="phero about-banner">
      <span className="blob b1" />
      <span className="blob b2" />
      <div className="wrap">
        <h1>
          <SplitText text="About Us" />
        </h1>
        <div className="crumbs">
          <Link to="/">Home</Link>
          <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
          <b>About Us</b>
        </div>
      </div>
    </section>
  )
}
