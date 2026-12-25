import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { showCompanyNumbers } from '@/config/company'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { HeroSection } from '../components/HeroSection'
import { ProcessSection } from '../components/ProcessSection'
import { ProjectsSection } from '../components/ProjectsSection'
import { ServicesSection } from '../components/ServicesSection'
import { SignalSection } from '../components/SignalSection'
import { StatsStrip } from '../components/StatsStrip'
import '../home.css'

export default function HomePage() {
  const { hash, key } = useLocation()
  const page = useRef<HTMLElement>(null)
  useScrollReveal(page)

  // The page is lazy-loaded, so /#projects from another page needs a scroll once it is mounted.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, key])

  return (
    <main className="home" ref={page}>
      <HeroSection />
      {showCompanyNumbers && <StatsStrip />}
      <ServicesSection />
      <ProjectsSection />
      <SignalSection />
      <ProcessSection />
      <section className="cta-s">
        <div className="wrap">
          <div className="cta-box">
            <div>
              <h3>Tell us what you want to build or automate</h3>
              <p>We reply within one business day. The first consultation is free.</p>
            </div>
            <Link to="/contact" className="btn">
              Start a project
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
