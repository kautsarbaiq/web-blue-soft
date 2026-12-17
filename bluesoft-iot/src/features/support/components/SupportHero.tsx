import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'

interface SupportHeroProps {
  query: string
  onQueryChange: (value: string) => void
}

export function SupportHero({ query, onQueryChange }: SupportHeroProps) {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
  }

  return (
    <section className="phero">
      <span className="blob b1" />
      <span className="blob b2" />
      <div className="wrap">
        <div className="crumbs">
          <Link to="/">Home</Link> / <span>Resources</span> / <span>Support</span>
        </div>
        <h1>
          How can we <em>help you</em> today?
        </h1>
        <p>
          Reach our engineers, track a request, or find quick answers. We keep your AI, IoT and software systems
          running smoothly.
        </p>
        <form className="sbar" onSubmit={handleSubmit}>
          <input
            type="search"
            placeholder="Search help topics…"
            aria-label="Search help topics"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
          />
          <button type="submit" aria-label="Search">
            <svg
              className="ic"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </form>
      </div>
    </section>
  )
}
