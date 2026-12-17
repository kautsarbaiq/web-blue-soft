import { emailHref } from '@/config/company'
import { useEffect, useRef, useState } from 'react'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import '../partner-program.css'
import { PartnerApplyForm } from '../components/PartnerApplyForm'
import { PartnerBenefits } from '../components/PartnerBenefits'
import { PartnerCompareBenefits } from '../components/PartnerCompareBenefits'
import { PartnerFaq } from '../components/PartnerFaq'
import { PartnerHero } from '../components/PartnerHero'
import { PartnerHowItWorks } from '../components/PartnerHowItWorks'
import { PartnerStatsRibbon } from '../components/PartnerStatsRibbon'
import { PartnerTiers, type PartnerTierName } from '../components/PartnerTiers'
import { PartnerWhoShouldApply } from '../components/PartnerWhoShouldApply'

const TITLE = 'Partner Program — BLUESOFT IOT SDN BHD'
const DESCRIPTION =
  'Join the BLUESOFT IOT Partner Program: refer, resell or co-deliver AI, IoT, cloud and mobile solutions and earn revenue share on every project.'

export default function PartnerProgramPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [selectedTier, setSelectedTier] = useState('')
  useScrollReveal(containerRef)

  useEffect(() => {
    const previousTitle = document.title
    document.title = TITLE

    const meta = document.querySelector('meta[name="description"]')
    const previousDescription = meta?.getAttribute('content') ?? null
    meta?.setAttribute('content', DESCRIPTION)

    return () => {
      document.title = previousTitle
      if (previousDescription !== null) meta?.setAttribute('content', previousDescription)
    }
  }, [])

  function handleApply(tier: PartnerTierName) {
    setSelectedTier(tier)
  }

  return (
    <div className="partner-page" ref={containerRef}>
      <PartnerHero />
      <PartnerStatsRibbon />
      <PartnerBenefits />
      <PartnerTiers onApply={handleApply} />
      <PartnerWhoShouldApply />
      <PartnerHowItWorks />
      <PartnerCompareBenefits />
      <PartnerFaq />
      <PartnerApplyForm selectedTier={selectedTier} onTierChange={setSelectedTier} />

      <section className="cta-s" id="contact">
        <div className="wrap">
          <div className="cta-box">
            <div>
              <h3>Ready to build something intelligent? Let&rsquo;s talk about your project.</h3>
              <p>Tell us what you are working on &mdash; we will reply within one business day.</p>
            </div>
            <a href={emailHref} className="btn">
              Get in Touch{' '}
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
