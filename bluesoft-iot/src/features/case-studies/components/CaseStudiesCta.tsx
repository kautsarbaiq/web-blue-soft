import { emailHref } from '@/config/company'
import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'

export function CaseStudiesCta() {
  return (
    <section className="cta-s" id="contact">
      <div className="wrap">
        <div className="cta-box">
          <div>
            <h3>Ready to build something intelligent? Let&rsquo;s talk about your project.</h3>
            <p>Tell us what you are working on &mdash; we will reply within one business day.</p>
          </div>
          <a href={emailHref} className="btn">
            Get in Touch <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
          </a>
        </div>
      </div>
    </section>
  )
}
