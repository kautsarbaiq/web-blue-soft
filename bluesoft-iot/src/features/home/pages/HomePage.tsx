import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { HeroSection } from '../components/HeroSection'
import { ProcessSection } from '../components/ProcessSection'
import { ProjectsSection } from '../components/ProjectsSection'
import { ServicesSection } from '../components/ServicesSection'
import { StatsStrip } from '../components/StatsStrip'
import '../home.css'

export default function HomePage() {
  const { hash, key } = useLocation()

  // The page is lazy-loaded, so /#projects from another page needs a scroll once it is mounted.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, key])

  return (
    <main className="home">
      <HeroSection />
      <StatsStrip />
      <ServicesSection />
      <ProjectsSection />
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
