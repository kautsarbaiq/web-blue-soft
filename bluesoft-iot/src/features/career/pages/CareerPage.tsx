import { useEffect, useRef } from 'react'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { CareerHero } from '../components/CareerHero'
import { CareerPerks } from '../components/CareerPerks'
import { JobList } from '../components/JobList'

const PAGE_TITLE = 'Careers — BLUESOFT IOT SDN BHD | Join Our Team'
const PAGE_DESCRIPTION =
  "Explore open roles at BLUESOFT IOT SDN BHD across software, AI, IoT, cloud and mobile engineering, and learn what it's like to work with us."

export default function CareerPage() {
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
      <CareerHero />
      <CareerPerks />
      <JobList />
    </div>
  )
}
