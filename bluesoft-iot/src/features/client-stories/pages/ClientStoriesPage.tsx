import { emailHref } from '@/config/company'
import { useEffect, useRef } from 'react'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { InlineSvg } from '@/components/common/InlineSvg'
import { ClientStoriesHero } from '../components/ClientStoriesHero'
import { ClientStoriesStats } from '../components/ClientStoriesStats'
import { ProcessSteps } from '../components/ProcessSteps'
import { StoryGrid } from '../components/StoryGrid'
import { storyIcons } from '../icons'

const PAGE_TITLE = 'Client Stories — BLUESOFT IOT SDN BHD'
const PAGE_DESCRIPTION = '17 client stories showing how BLUESOFT IOT SDN BHD delivers AI, IoT, cloud and software projects across industries.'

export default function ClientStoriesPage() {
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
    <div className="stories-page" ref={containerRef}>
      <ClientStoriesHero />
      <ClientStoriesStats />
      <StoryGrid />
      <ProcessSteps />
      <section className="cta-s" id="contact">
        <div className="wrap">
          <div className="cta-box">
            <div>
              <h3>Ready to build something intelligent? Let&rsquo;s talk about your project.</h3>
              <p>Tell us what you are working on &mdash; we will reply within one business day.</p>
            </div>
            <a href={emailHref} className="btn">
              Get in Touch <InlineSvg className="ic" {...storyIcons.arrowRight} />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
