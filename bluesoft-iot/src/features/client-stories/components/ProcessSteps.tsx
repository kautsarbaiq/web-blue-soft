import { Link } from 'react-router-dom'
import { InlineSvg } from '@/components/common/InlineSvg'
import { storyIcons } from '../icons'

const steps = [
  { n: '1', title: 'Discover', desc: 'We spend time on-site with your people to map the real problem and agree what success looks like.' },
  { n: '2', title: 'Design', desc: 'Prototypes, architecture and a clear plan, shared early so you can steer before we build.' },
  { n: '3', title: 'Build', desc: 'Short sprints with working demos every two weeks, so there are no surprises at the end.' },
  { n: '4', title: 'Launch & Grow', desc: 'Phased rollout, training and ongoing support, with metrics tracked against the goals we set.' },
]

export function ProcessSteps() {
  return (
    <section className="sec alt" id="process">
      <div className="wrap center">
        <span className="eyebrow">How We Work</span>
        <h2 className="title">The Same Proven Path in Every Story</h2>
        <p className="lead">No matter the industry, each project moves through the same four phases.</p>
        <div className="steps">
          {steps.map((step) => (
            <div className="step rv" key={step.title}>
              <div className="n">{step.n}</div>
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
        <div className="wwcta" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', marginTop: '3rem' }}>
          <Link to="/contact" className="btn btn-a">
            Start Your Story <InlineSvg className="ic" {...storyIcons.arrowRight} />
          </Link>
          <Link to="/how-we-work" className="btn btn-o btn-d">
            See How We Work
          </Link>
        </div>
      </div>
    </section>
  )
}
