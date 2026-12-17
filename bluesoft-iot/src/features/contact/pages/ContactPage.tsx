import { useEffect, useRef } from 'react'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { ContactCallCta } from '../components/ContactCallCta'
import { ContactFaq } from '../components/ContactFaq'
import { ContactFormSection } from '../components/ContactFormSection'
import { ContactHero } from '../components/ContactHero'
import { ContactInfoStrip } from '../components/ContactInfoStrip'
import { ContactOffice } from '../components/ContactOffice'

const PAGE_TITLE = 'Contact Us — BLUESOFT IOT SDN BHD | AI, IoT & Software Development'
const PAGE_DESCRIPTION =
  'Contact BLUESOFT IOT SDN BHD in Shah Alam, Selangor, Malaysia. Tell us about your AI, IoT, cloud or mobile project and we will reply within one business day.'

export default function ContactPage() {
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
    <div ref={containerRef}>
      <ContactHero />
      <ContactInfoStrip />
      <ContactFormSection />
      <ContactOffice />
      <ContactFaq />
      <ContactCallCta />
    </div>
  )
}
