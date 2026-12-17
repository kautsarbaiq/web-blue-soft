import { useEffect, useRef } from 'react'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { CaseStudiesCta } from '../components/CaseStudiesCta'
import { CaseStudiesHero } from '../components/CaseStudiesHero'
import { CaseStudiesList } from '../components/CaseStudiesList'
import { CaseStudiesRibbon } from '../components/CaseStudiesRibbon'
import { CaseStudiesTestimonials } from '../components/CaseStudiesTestimonials'
import { ImpactBand } from '../components/ImpactBand'

const PAGE_TITLE = 'Case Studies — BLUESOFT IOT SDN BHD | AI, IoT & Software Projects'
const PAGE_DESCRIPTION =
  'Explore Bluesoft IoT case studies: AI, IoT, cloud, analytics, EdTech and mobile projects delivered for organisations across Malaysia and Southeast Asia, with measurable results.'

export default function CaseStudiesPage() {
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
    <div className="cs-page" ref={containerRef}>
      <CaseStudiesHero />
      <CaseStudiesRibbon />
      <CaseStudiesList />
      <ImpactBand />
      <CaseStudiesTestimonials />
      <CaseStudiesCta />
    </div>
  )
}
