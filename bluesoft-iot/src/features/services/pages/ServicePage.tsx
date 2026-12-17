import { emailHref } from '@/config/company'
import { useEffect, useRef } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { siteIcons } from '@/assets/icons/siteIcons'
import { InlineSvg } from '@/components/common/InlineSvg'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { ServiceFaqSection } from '../components/ServiceFaqSection'
import { ServiceHero } from '../components/ServiceHero'
import { ServiceOffer } from '../components/ServiceOffer'
import { ServiceOverview } from '../components/ServiceOverview'
import { ServiceProcess } from '../components/ServiceProcess'
import { ServiceRelated } from '../components/ServiceRelated'
import { ServiceStats } from '../components/ServiceStats'
import { ServiceTechMarquee } from '../components/ServiceTechMarquee'
import { ServiceWhy } from '../components/ServiceWhy'
import { serviceDataMap } from '../data'

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>()
  const data = slug ? serviceDataMap[slug] : undefined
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
    <div className="svc-page" ref={containerRef}>
      <ServiceHero data={data} />
      <ServiceStats stats={data.stats} />
      <ServiceOverview data={data} />
      <ServiceOffer data={data} />
      <ServiceWhy data={data} />
      <ServiceTechMarquee techStack={data.techStack} />
      <ServiceProcess data={data} />
      <ServiceFaqSection data={data} />
      <ServiceRelated data={data} />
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
