import { Link } from 'react-router-dom'
import { InlineSvg } from '@/components/common/InlineSvg'
import { storyIcons } from '../icons'

export function ClientStoriesHero() {
  return (
    <section className="phero">
      <span className="blob b1" />
      <span className="blob b2" />
      <div className="wrap">
        <div>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <InlineSvg className="ic" {...storyIcons.chevronDown} />
            <Link to="/about">Company</Link>
            <InlineSvg className="ic" {...storyIcons.chevronDown} />
            <b>Client Stories</b>
          </nav>
          <span className="tag">
            <i /> Real problems. Measurable outcomes.
          </span>
          <h1>
            Client Stories: <em>How We Work</em> With the Teams We Serve
          </h1>
          <p>
            From factory floors and farms to hospitals and city halls &mdash; 17 stories showing how we listen
            first, build in the open and measure what matters.
          </p>
        </div>
      </div>
    </section>
  )
}
