import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { SplitText } from '@/components/common/SplitText'

const steps = [
  { title: 'Discover', text: 'We study your goals, users and constraints in focused workshops.' },
  { title: 'Design', text: 'You approve the architecture and a working prototype before we build.' },
  { title: 'Develop', text: 'You see tested progress every two weeks, not a surprise at the end.' },
  { title: 'Support', text: 'We launch, monitor and keep improving the system with you.' },
]

export function ProcessSection() {
  return (
    <section className="sec home-process" id="process">
      <div className="wrap">
        <div className="head">
          <h2 className="title"><SplitText text="From first idea to long-term support" /></h2>
          <Link to="/how-we-work" className="textlink">
            How we work
          </Link>
        </div>
        <ol className="path">
          {steps.map((step, i) => (
            <li key={step.title} className="rv" style={{ '--d': `${i * 120}ms` } as CSSProperties}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
