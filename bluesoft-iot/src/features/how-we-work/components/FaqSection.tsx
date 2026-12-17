import { InlineSvg } from '@/components/common/InlineSvg'
import { hwwIcons } from '../icons'

const faqs = [
  {
    q: 'How long does a typical project take?',
    a: 'It depends on scope. A focused MVP often takes 8–12 weeks, while larger platforms are delivered in phases so that value reaches users early. We give you a realistic estimate at the end of the Discover phase.',
  },
  {
    q: 'How will I know what is happening on my project?',
    a: 'You get access to our shared backlog and board, a demo every two weeks, and a regular status report. Your project manager is always available for questions.',
  },
  {
    q: 'Can we change requirements once development has started?',
    a: 'Yes. Agile delivery is designed for change. New ideas are added to the backlog, prioritised with you, and planned into upcoming sprints with the budget impact made clear.',
  },
  {
    q: 'Who owns the source code and intellectual property?',
    a: 'You do. Once the agreed payments are made, all source code, designs and documentation created for your project are transferred to you.',
  },
  {
    q: 'Do you work with teams in other time zones?',
    a: 'Yes. We schedule overlap hours that suit your team, and our written updates and recorded demos keep everyone informed across locations.',
  },
  {
    q: 'What happens after the product goes live?',
    a: 'We offer support and maintenance plans covering monitoring, security updates, bug fixes and continuous improvement, with response times agreed in an SLA.',
  },
]

export function FaqSection() {
  return (
    <section className="sec" id="faq">
      <div className="wrap center">
        <span className="eyebrow">FAQs</span>
        <h2 className="title">Questions About Working With Us</h2>
        <p className="lead">Quick answers to what clients ask us most often before getting started.</p>
        <div className="faq rv">
          {faqs.map((item) => (
            <details key={item.q}>
              <summary>
                {item.q}
                <InlineSvg className="ic" {...hwwIcons.chevronDown} />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
