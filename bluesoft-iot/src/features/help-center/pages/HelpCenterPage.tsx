import { emailHref } from '@/config/company'
import { useEffect, useRef, useState } from 'react'
import { siteIcons } from '@/assets/icons/siteIcons'
import { InlineSvg } from '@/components/common/InlineSvg'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import type { HelpCenterCategory } from '../data/faqs'
import { HelpCenterContact } from '../components/HelpCenterContact'
import { HelpCenterFaq } from '../components/HelpCenterFaq'
import { HelpCenterHero } from '../components/HelpCenterHero'
import { HelpCenterHowItWorks } from '../components/HelpCenterHowItWorks'
import { HelpCenterStatsRibbon } from '../components/HelpCenterStatsRibbon'
import { HelpCenterTopics } from '../components/HelpCenterTopics'
import '../help-center.css'

export default function HelpCenterPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const faqRef = useRef<HTMLDivElement>(null)
  useScrollReveal(containerRef)

  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState<HelpCenterCategory | 'all'>('all')

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Help Center — BLUESOFT IOT SDN BHD'
    const meta = document.querySelector('meta[name="description"]')
    const previousDescription = meta?.getAttribute('content') ?? null
    meta?.setAttribute(
      'content',
      'BLUESOFT IOT SDN BHD Help Center: answers about our software, AI and IoT services, project delivery, security, billing and support.',
    )
    return () => {
      document.title = previousTitle
      if (previousDescription !== null) meta?.setAttribute('content', previousDescription)
    }
  }, [])

  function scrollToFaq() {
    faqRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  function handleSearchChange(value: string) {
    setSearchTerm(value)
    if (value && activeCategory !== 'all') setActiveCategory('all')
  }

  function handlePopularClick(term: string) {
    handleSearchChange(term)
    scrollToFaq()
  }

  function handleSelectTopic(category: HelpCenterCategory) {
    setSearchTerm('')
    setActiveCategory(category)
  }

  return (
    <div className="hc-page" ref={containerRef}>
      <main>
        <HelpCenterHero
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          onSearchSubmit={scrollToFaq}
          onPopularClick={handlePopularClick}
        />
        <HelpCenterStatsRibbon />
        <HelpCenterTopics onSelectTopic={handleSelectTopic} />
        <HelpCenterFaq
          ref={faqRef}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchTerm={searchTerm}
        />
        <HelpCenterHowItWorks />
        <HelpCenterContact />
      </main>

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
