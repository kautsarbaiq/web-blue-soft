import { Link } from 'react-router-dom'
import type { FormEvent } from 'react'

interface HelpCenterHeroProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  onSearchSubmit: () => void
  onPopularClick: (term: string) => void
}

const popularSearches = [
  { label: 'Getting a quote', term: 'quote' },
  { label: 'Project timelines', term: 'timeline' },
  { label: 'Data security', term: 'security' },
  { label: 'Support plans', term: 'support' },
]

export function HelpCenterHero({ searchTerm, onSearchChange, onSearchSubmit, onPopularClick }: HelpCenterHeroProps) {
  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    onSearchSubmit()
  }

  return (
    <section className="hc-hero">
      <span className="blob b1" />
      <span className="blob b2" />
      <div className="wrap">
        <div className="crumbs">
          <Link to="/">Home</Link>
          <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <span>Resources</span>
          <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <span>Help Center</span>
        </div>
        <span className="tag">
          <i />
          Help Center &amp; Support
        </span>
        <h1>
          How can we <em>help</em> you today?
        </h1>
        <p className="sub">
          Search answers about our services, project delivery, security and support &mdash; or reach our team
          directly. We reply within one business day.
        </p>
        <form className="hc-search" onSubmit={handleSubmit} role="search">
          <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            placeholder="Search for answers, e.g. &ldquo;support plan&rdquo;, &ldquo;data security&rdquo;&hellip;"
            aria-label="Search the Help Center"
            autoComplete="off"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <button className="btn btn-a" type="submit">
            Search
          </button>
        </form>
        <div className="hc-pop">
          <span>Popular:</span>
          {popularSearches.map((item) => (
            <button key={item.term} type="button" onClick={() => onPopularClick(item.term)}>
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
