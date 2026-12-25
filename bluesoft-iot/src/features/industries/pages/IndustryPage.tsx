import { showCompanyNumbers } from '@/config/company'
import { emailHref } from '@/config/company'
import { useEffect, useRef } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { siteIcons } from '@/assets/icons/siteIcons'
import { InlineSvg } from '@/components/common/InlineSvg'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { IndustryFaqSection } from '../components/IndustryFaqSection'
import { IndustryHero } from '../components/IndustryHero'
import { IndustryModules } from '../components/IndustryModules'
import { IndustryOverview } from '../components/IndustryOverview'
import { IndustryProcess } from '../components/IndustryProcess'
import { IndustryRelated } from '../components/IndustryRelated'
import { IndustryStats } from '../components/IndustryStats'
import { IndustryTechMarquee } from '../components/IndustryTechMarquee'
import { IndustryUseCases } from '../components/IndustryUseCases'
import { IndustryWhy } from '../components/IndustryWhy'
import { industryDataMap } from '../data'

export default function IndustryPage() {
  const { slug } = useParams<{ slug: string }>()
  const data = slug ? industryDataMap[slug] : undefined
  const containerRef = useRef<HTMLDivElement>(null)
  useScrollReveal(containerRef)

  useEffect(() => {
    if (!data) return
    const previousTitle = document.title
    document.title = data.metaTitle

    const meta = document.querySelector('meta[name="description"]')
    const previousDescription = meta?.getAttribute('content') ?? null
    meta?.setAttribute('content', data.metaDescription)

    return () => {
      document.title = previousTitle
      if (previousDescription !== null) meta?.setAttribute('content', previousDescription)
    }
  }, [data])

  if (!data) return <Navigate to="/" replace />

  return (
    <div className="ind-page" ref={containerRef}>
      <IndustryHero data={data} />
      {showCompanyNumbers && <IndustryStats stats={data.stats} />}
      <IndustryOverview data={data} />
      <IndustryModules data={data} />
      <IndustryWhy data={data} />
      <IndustryProcess data={data} />
      <IndustryTechMarquee techStack={data.techStack} />
      <IndustryUseCases data={data} />
      <IndustryFaqSection data={data} />
      <IndustryRelated data={data} />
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
