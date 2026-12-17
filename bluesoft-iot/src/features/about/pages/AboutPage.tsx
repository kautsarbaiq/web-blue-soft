import { useEffect, useRef } from 'react'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { AboutCompany } from '../components/AboutCompany'
import { AboutHero } from '../components/AboutHero'
import { ContactCta } from '../components/ContactCta'
import { Purpose } from '../components/Purpose'
import { Team } from '../components/Team'
import { WorkProcess } from '../components/WorkProcess'
import '../about.css'

const PAGE_TITLE = 'About Us — BLUESOFT IOT SDN BHD | AI, IoT & Software Development'
const PAGE_DESCRIPTION =
  'Learn about BLUESOFT IOT SDN BHD — our mission, values, leadership team and how we build AI, IoT, cloud and mobile software from Shah Alam, Malaysia.'

export default function AboutPage() {
  const containerRef = useRef<HTMLElement>(null)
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
    <main className="about-page" ref={containerRef}>
      <AboutHero />
      <AboutCompany />
      <Purpose />
      <WorkProcess />
      <Team />
      <ContactCta />
    </main>
  )
}
