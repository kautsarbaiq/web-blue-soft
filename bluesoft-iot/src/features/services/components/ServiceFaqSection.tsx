import type { ServiceData } from '../types/service.types'

interface ServiceFaqSectionProps {
  data: ServiceData
}

export function ServiceFaqSection({ data }: ServiceFaqSectionProps) {
  return (
    <section className="sec" id="faq">
      <div className="wrap center">
        <span className="eyebrow">{data.faqEyebrow}</span>
        <h2 className="title">{data.faqTitle}</h2>
        <p className="lead">{data.faqLead}</p>
        <div className="faq">
          {data.faqs.map((faq) => (
            <details key={faq.q}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
