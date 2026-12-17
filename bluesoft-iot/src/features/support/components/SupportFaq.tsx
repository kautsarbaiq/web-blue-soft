import { company } from '@/config/company'
import { useMemo } from 'react'

interface Faq {
  q: string
  a: string
}

const faqs: Faq[] = [
  {
    q: 'How do I raise a support request?',
    a: `Use the ticket form on this page, email ${company.email}, or call us during business hours. Every request gets a ticket number so you can track it.`,
  },
  {
    q: 'What are your support hours?',
    a: 'Standard support runs Monday to Friday, 9:00 – 18:00 (Malaysia time). Business and Enterprise plans include extended or 24/7 coverage for critical issues.',
  },
  {
    q: 'How quickly will I get a response?',
    a: 'Response targets depend on severity and plan — from under 1 hour for critical incidents on Enterprise to one business day on Standard.',
  },
  {
    q: 'Do you support systems you did not build?',
    a: 'Yes, after a short technical review we can onboard existing applications, IoT deployments and cloud environments into a managed support plan.',
  },
  {
    q: 'Can I get a dedicated support engineer?',
    a: 'Enterprise plans include a named technical lead who knows your architecture, release history and escalation contacts.',
  },
  {
    q: 'Where can I check service status?',
    a: 'The live status panel below shows current availability of our hosted platforms, with incident notes when something is degraded.',
  },
]

function ChevronIcon() {
  return (
    <svg
      className="ic"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

interface SupportFaqProps {
  query: string
}

export function SupportFaq({ query }: SupportFaqProps) {
  const term = query.trim().toLowerCase()
  const matches = useMemo(() => faqs.map((faq) => `${faq.q} ${faq.a}`.toLowerCase().includes(term)), [term])

  return (
    <section className="sec" id="faq">
      <div className="wrap center rv">
        <span className="eyebrow">FAQs</span>
        <h2 className="title">Frequently asked questions</h2>
        <p className="lead">Quick answers to the things people ask us most.</p>
        <div className="faq" style={{ textAlign: 'left' }}>
          {faqs.map((faq, index) => (
            <details key={faq.q} style={matches[index] ? undefined : { display: 'none' }}>
              <summary>
                {faq.q} <ChevronIcon />
              </summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
