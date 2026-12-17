import { emailHref } from '@/config/company'
import { useEffect, useRef } from 'react'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { InlineSvg } from '@/components/common/InlineSvg'
import { Collaboration } from '../components/Collaboration'
import { DeliveryRibbon } from '../components/DeliveryRibbon'
import { EngagementModels } from '../components/EngagementModels'
import { FaqSection } from '../components/FaqSection'
import { HowWeWorkHero } from '../components/HowWeWorkHero'
import { PhaseTimeline } from '../components/PhaseTimeline'
import { Principles } from '../components/Principles'
import { QualitySecurity } from '../components/QualitySecurity'
import { hwwIcons } from '../icons'

const PAGE_TITLE = 'How We Work — BLUESOFT IOT SDN BHD'
const PAGE_DESCRIPTION =
  'How BLUESOFT IOT SDN BHD works: a transparent, agile six-phase delivery process from discovery to long-term support.'

export default function HowWeWorkPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  useScrollReveal(containerRef)

  useEffect(() => {
    const previousTitle = document.title
    document.title = PAGE_TITLE

    const meta = document.querySelector('meta[name="description"]')
    const previousDescription = meta?.getAttribute('content') ?? null
    meta?.setAttribute('content', PAGE_DESCRIPTION)

    return () => {
      document.title = previousTitle
      if (previousDescription !== null) meta?.setAttribute('content', previousDescription)
    }
  }, [])

  return (
    <div className="hww-page" ref={containerRef}>
      <HowWeWorkHero />
      <DeliveryRibbon />
      <Principles />
      <PhaseTimeline />
      <Collaboration />
      <EngagementModels />
      <QualitySecurity />
      <FaqSection />
      <section className="cta-s" id="contact">
        <div className="wrap">
          <div className="cta-box">
            <div>
              <h3>Ready to build something intelligent? Let&rsquo;s talk about your project.</h3>
              <p>Tell us what you are working on &mdash; we will reply within one business day.</p>
            </div>
            <a href={emailHref} className="btn">
              Get in Touch <InlineSvg className="ic" {...hwwIcons.arrowRight} />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
