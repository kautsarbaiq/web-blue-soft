import { emailHref } from '@/config/company'
import { useEffect, useRef, useState } from 'react'
import { siteIcons } from '@/assets/icons/siteIcons'
import { InlineSvg } from '@/components/common/InlineSvg'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { SupportChannels } from '../components/SupportChannels'
import { SupportFaq } from '../components/SupportFaq'
import { SupportHero } from '../components/SupportHero'
import { SupportPlans } from '../components/SupportPlans'
import { SupportStatus } from '../components/SupportStatus'
import { SupportTicketForm } from '../components/SupportTicketForm'
import '../support.css'

export default function SupportPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  useScrollReveal(containerRef)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Support — BLUESOFT IOT SDN BHD'

    const meta = document.querySelector('meta[name="description"]')
    const previousDescription = meta?.getAttribute('content') ?? null
    meta?.setAttribute(
      'content',
      'Get help from BLUESOFT IOT SDN BHD: support channels, service plans, ticket submission, FAQs and system status.',
    )

    return () => {
      document.title = previousTitle
      if (previousDescription !== null) meta?.setAttribute('content', previousDescription)
    }
  }, [])

  function handleQueryChange(value: string) {
    setQuery(value)
    if (value.trim()) window.location.hash = 'faq'
  }

  return (
    <div className="support-page" ref={containerRef}>
      <SupportHero query={query} onQueryChange={handleQueryChange} />
      <SupportChannels />
      <SupportPlans />
      <SupportTicketForm />
      <SupportStatus />
      <SupportFaq query={query} />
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
    </div>
  )
}
