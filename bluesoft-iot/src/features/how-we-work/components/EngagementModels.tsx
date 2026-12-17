import { Link } from 'react-router-dom'
import { InlineSvg } from '@/components/common/InlineSvg'
import { hwwIcons } from '../icons'

const models = [
  {
    tag: 'Best for clear scope',
    title: 'Fixed Scope',
    desc: 'A defined deliverable with an agreed price and timeline — ideal for well-understood projects and MVPs.',
    items: ['Fixed budget and milestones', 'Detailed scope and acceptance criteria', 'Change requests handled transparently'],
    pop: false,
  },
  {
    tag: 'Most flexible',
    title: 'Time & Materials',
    desc: 'Pay for the effort you use. Perfect when requirements will evolve as you learn from users.',
    items: ['Adjust priorities every sprint', 'Monthly invoicing on actual hours', 'Full visibility of time and progress'],
    pop: true,
  },
  {
    tag: 'Long-term partnership',
    title: 'Dedicated Team',
    desc: 'A committed squad of engineers, designers and QA that works exclusively on your roadmap.',
    items: ['Scale the team up or down', 'Deep product and domain knowledge', 'Predictable monthly cost'],
    pop: false,
  },
]

export function EngagementModels() {
  return (
    <section className="sec" id="engagement">
      <div className="wrap center">
        <span className="eyebrow">Engagement Models</span>
        <h2 className="title">Flexible Ways to Work Together</h2>
        <p className="lead">Choose the model that fits your budget, certainty and speed &mdash; and switch as your needs evolve.</p>
        <div className="cards" style={{ textAlign: 'left' }}>
          {models.map((model) => (
            <article className={`card model rv${model.pop ? ' pop' : ''}`} key={model.title}>
              <span className="tagm">{model.tag}</span>
              <h3>{model.title}</h3>
              <p>{model.desc}</p>
              <ul>
                {model.items.map((item) => (
                  <li key={item}>
                    <InlineSvg className="ic" {...hwwIcons.check} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="more">
                Discuss this model <InlineSvg className="ic" {...hwwIcons.arrowRight} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
