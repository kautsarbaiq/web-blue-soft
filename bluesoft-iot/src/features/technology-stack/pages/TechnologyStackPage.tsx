import { emailHref } from '@/config/company'
import { useEffect, useRef } from 'react'
import { siteIcons } from '@/assets/icons/siteIcons'
import { InlineSvg } from '@/components/common/InlineSvg'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import '../technology-stack.css'
import { TechStackAgenticPillar } from '../components/TechStackAgenticPillar'
import { TechStackDotnetPillar } from '../components/TechStackDotnetPillar'
import { TechStackExtraPortfolio } from '../components/TechStackExtraPortfolio'
import { TechStackHero } from '../components/TechStackHero'
import { TechStackJavaPillar } from '../components/TechStackJavaPillar'
import { TechStackNodePillar } from '../components/TechStackNodePillar'
import { TechStackStatsRibbon } from '../components/TechStackStatsRibbon'

const PAGE_TITLE = 'Technology Stack — BLUESOFT IOT SDN BHD'
const PAGE_DESCRIPTION =
  'The technology stack and delivered projects of BLUESOFT IOT SDN BHD: Agentic AI and LLM systems, .NET, Node.js/React and Java Spring Boot.'

export default function TechnologyStackPage() {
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
    <div className="ts-page" ref={containerRef}>
      <TechStackHero />
      <TechStackStatsRibbon />
      <TechStackAgenticPillar />
      <TechStackDotnetPillar />
      <TechStackNodePillar />
      <TechStackJavaPillar />
      <TechStackExtraPortfolio />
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
