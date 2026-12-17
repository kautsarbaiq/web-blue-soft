import { Link } from 'react-router-dom'
import { InlineSvg } from '@/components/common/InlineSvg'
import { hwwIcons } from '../icons'

const cycle = [
  { label: 'Discover & Define', dur: '1–2 wks' },
  { label: 'Design & Architect', dur: '2–3 wks' },
  { label: 'Develop in Sprints', dur: '2-wk cycles' },
  { label: 'Test & Secure', dur: 'Continuous' },
  { label: 'Deploy & Launch', dur: '1 wk' },
  { label: 'Support & Evolve', dur: 'Ongoing' },
]

export function HowWeWorkHero() {
  return (
    <section className="phero">
      <span className="blob b1" />
      <span className="blob b2" />
      <div className="wrap">
        <div>
          <div className="crumbs">
            <Link to="/">Home</Link>
            <InlineSvg className="ic" {...hwwIcons.chevronDown} />
            <Link to="/about">Company</Link>
            <InlineSvg className="ic" {...hwwIcons.chevronDown} />
            <b>How We Work</b>
          </div>
          <span className="tag">
            <i /> Our Delivery Approach
          </span>
          <h1>
            A Clear, Collaborative Path from <em>Idea</em> to Impact
          </h1>
          <p>
            Great software is the result of a great process. Here is exactly how our team works with yours &mdash;
            transparent, agile and focused on the outcomes that matter.
          </p>
          <div className="cta">
            <a href="#phases" className="btn btn-a">
              Explore the Process <InlineSvg className="ic" {...hwwIcons.arrowRight} />
            </a>
            <Link to="/contact" className="btn btn-o">
              Talk to Our Team
            </Link>
          </div>
        </div>
        <div className="cycle rv">
          <h6>Our Six-Phase Journey</h6>
          <ol>
            {cycle.map((item, i) => (
              <li key={item.label}>
                <b>{String(i + 1).padStart(2, '0')}</b>
                {item.label}
                <span>{item.dur}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
