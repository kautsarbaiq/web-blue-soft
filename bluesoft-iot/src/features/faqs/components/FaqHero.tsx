import type { ChangeEvent, FormEvent } from 'react'
import { Link } from 'react-router-dom'

interface FaqHeroProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  onClear: () => void
}

export function FaqHero({ searchTerm, onSearchChange, onClear }: FaqHeroProps) {
  function handleSubmit(e: FormEvent) {
    e.preventDefault()
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    onSearchChange(e.target.value)
  }

  return (
    <section className="phero">
      <span className="blob b1" />
      <span className="blob b2" />
      <div className="wrap">
        <span className="crumb">
          <i />
          <Link to="/">Home</Link> / Resources / FAQs
        </span>
        <h1>
          Frequently Asked <em>Questions</em>
        </h1>
        <p>
          Quick answers about our services, process, pricing, security and support. Can&rsquo;t find what you need?
          Our team replies within one business day.
        </p>
        <form className={`fsearch${searchTerm ? ' has' : ''}`} role="search" onSubmit={handleSubmit}>
          <svg
            className="ic"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            id="fq"
            type="search"
            placeholder="Search questions, e.g. “IoT”, “security”, “pricing”…"
            aria-label="Search FAQs"
            autoComplete="off"
            value={searchTerm}
            onChange={handleChange}
          />
          <button type="button" onClick={onClear}>
            Clear
          </button>
        </form>
      </div>
    </section>
  )
}
