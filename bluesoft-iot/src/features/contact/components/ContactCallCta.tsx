import { mobileHref } from '@/config/company'
import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'

export function ContactCallCta() {
  return (
    <section className="cta-s">
      <div className="wrap">
        <div className="cta-box">
          <div>
            <h3>Prefer to talk it through? Give our team a call.</h3>
            <p>We&rsquo;ll share ideas, answer questions and outline next steps &mdash; no obligation.</p>
          </div>
          <a href={mobileHref} className="btn">
            Call Us Now <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
          </a>
        </div>
      </div>
    </section>
  )
}
