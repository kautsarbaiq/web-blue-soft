import type { HelpCenterCategory } from '../data/faqs'
import { helpCenterTopics } from '../data/topics'

interface HelpCenterTopicsProps {
  onSelectTopic: (category: HelpCenterCategory) => void
}

export function HelpCenterTopics({ onSelectTopic }: HelpCenterTopicsProps) {
  return (
    <section className="sec" id="topics">
      <div className="wrap center rv">
        <span className="eyebrow">Browse by Topic</span>
        <h2 className="title">Find Help Where You Need It</h2>
        <p className="lead">Pick a category to jump straight to the most relevant questions and guides.</p>
        <div className="hc-topics">
          {helpCenterTopics.map((topic) => (
            <a
              key={topic.num}
              className="card"
              href="#faq"
              onClick={() => onSelectTopic(topic.category)}
            >
              <span className="num">{topic.num}</span>
              <div className="ibox">{topic.icon}</div>
              <h3>{topic.title}</h3>
              <span className="cnt">{topic.count}</span>
              <ul>
                {topic.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <span className="more">
                View answers{' '}
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
