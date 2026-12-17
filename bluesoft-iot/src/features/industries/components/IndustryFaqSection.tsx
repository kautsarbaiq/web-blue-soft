import { siteIcons } from '@/assets/icons/siteIcons'
import { InlineSvg } from '@/components/common/InlineSvg'
import type { IndustryData } from '../types/industry.types'

interface IndustryFaqSectionProps {
  data: IndustryData
}

export function IndustryFaqSection({ data }: IndustryFaqSectionProps) {
  return (
    <section className="sec" id="faq">
      <div className="wrap center">
        <span className="eyebrow">FAQ</span>
        <h2 className="title">Frequently Asked Questions</h2>
        <p className="lead">Quick answers to common questions about {data.overviewEyebrow} projects.</p>
        <div className="faqs">
          {data.faqs.map((faq) => (
            <details key={faq.q}>
              <summary>
                {faq.q}
                <InlineSvg className="ic" {...siteIcons['nav.chevron']} />
              </summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
