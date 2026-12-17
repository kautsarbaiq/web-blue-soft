import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'

const faqs = [
  {
    q: 'How quickly will I hear back?',
    a: 'We reply to every enquiry within one business day. Messages sent outside working hours are answered first thing the next working day.',
  },
  {
    q: 'Do you work with early-stage ideas?',
    a: 'Yes. Many projects start as a rough idea. We help shape scope, validate feasibility and plan an MVP before any large commitment.',
  },
  {
    q: 'Can you sign an NDA first?',
    a: 'Of course. Let us know in your message and we will send a mutual NDA before you share anything confidential.',
  },
  {
    q: 'What does a first call involve?',
    a: 'A relaxed 30-minute conversation about your goals, users, existing systems and timeline. You leave with practical next steps — no obligation.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Yes. We offer maintenance, monitoring and ongoing improvement plans so your product keeps performing as it grows.',
  },
]

export function ContactFaq() {
  return (
    <section className="sec" id="faq">
      <div className="wrap center">
        <span className="eyebrow">Good to Know</span>
        <h2 className="title">Frequently Asked Questions</h2>
        <p className="lead">Quick answers before you get in touch.</p>
        <div className="faq">
          {faqs.map((item) => (
            <details className="rv" key={item.q}>
              <summary>
                {item.q}
                <InlineSvg className="ic" {...siteIcons['nav.chevron']} />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
