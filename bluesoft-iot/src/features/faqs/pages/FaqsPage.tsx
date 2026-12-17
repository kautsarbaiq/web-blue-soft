import { emailHref } from '@/config/company'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'
import { faqCategories, faqs, type FaqCategory } from '../data/faqs'
import { FaqHero } from '../components/FaqHero'
import { FaqStatsRibbon } from '../components/FaqStatsRibbon'
import { FaqSidebar } from '../components/FaqSidebar'
import { FaqGroup } from '../components/FaqGroup'
import { FaqHelpCards } from '../components/FaqHelpCards'
import '../faqs.css'

const PAGE_TITLE = 'FAQs — BLUESOFT IOT SDN BHD | AI, IoT & Software Development'
const PAGE_DESCRIPTION =
  'Answers to common questions about Bluesoft IoT Sdn Bhd — services, process, pricing, security and getting started with your AI, IoT, cloud or software project.'

const groupIcons: Record<FaqCategory, ReactNode> = {
  general: (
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
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  ),
  services: (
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
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  process: (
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
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  ),
  pricing: (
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
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  security: (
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
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  ),
  support: (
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
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
    </svg>
  ),
}

export default function FaqsPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  useScrollReveal(containerRef)

  const [activeCategory, setActiveCategory] = useState<FaqCategory | 'all'>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [openIds, setOpenIds] = useState<Set<number>>(new Set())
  const itemRefs = useRef<Map<number, HTMLDivElement>>(new Map())
  const hashHandled = useRef(false)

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

  // Port of the source's FAQPage JSON-LD schema.
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((entry) => ({
        '@type': 'Question',
        name: entry.question,
        acceptedAnswer: { '@type': 'Answer', text: entry.answer },
      })),
    }
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(schema)
    document.head.appendChild(script)
    return () => {
      document.head.removeChild(script)
    }
  }, [])

  const term = searchTerm.trim().toLowerCase()

  const visibleEntries = useMemo(() => {
    return faqs.filter((entry) => {
      const matchesCategory = activeCategory === 'all' || entry.category === activeCategory
      const matchesTerm = !term || (entry.question + ' ' + entry.answer).toLowerCase().includes(term)
      return matchesCategory && matchesTerm
    })
  }, [activeCategory, term])

  const visibleIds = useMemo(() => new Set(visibleEntries.map((e) => e.id)), [visibleEntries])

  // Auto-open any visible item whose answer text matches the search term, mirroring the source.
  useEffect(() => {
    if (!term) return
    setOpenIds((prev) => {
      const next = new Set(prev)
      let changed = false
      for (const entry of visibleEntries) {
        if (entry.answer.toLowerCase().includes(term) && !next.has(entry.id)) {
          next.add(entry.id)
          changed = true
        }
      }
      return changed ? next : prev
    })
    // Only re-run when the search term itself changes, matching the source's one-shot auto-open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [term])

  // Deep link support: `#qN` opens and scrolls to that question on mount.
  useEffect(() => {
    if (hashHandled.current) return
    hashHandled.current = true
    const match = window.location.hash.match(/^#q(\d+)$/)
    if (!match) return
    const id = Number(match[1])
    if (!faqs.some((f) => f.id === id)) return
    setOpenIds((prev) => (prev.has(id) ? prev : new Set(prev).add(id)))
    const timer = setTimeout(() => {
      itemRefs.current.get(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 150)
    return () => clearTimeout(timer)
  }, [])

  function registerRef(id: number, el: HTMLDivElement | null) {
    if (el) itemRefs.current.set(id, el)
    else itemRefs.current.delete(id)
  }

  function toggleItem(id: number) {
    setOpenIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const allVisibleOpen = visibleEntries.length > 0 && visibleEntries.every((e) => openIds.has(e.id))

  function toggleExpandAll() {
    setOpenIds((prev) => {
      const next = new Set(prev)
      if (allVisibleOpen) {
        for (const entry of visibleEntries) next.delete(entry.id)
      } else {
        for (const entry of visibleEntries) next.add(entry.id)
      }
      return next
    })
  }

  const countLabel =
    visibleEntries.length === 0
      ? 'No questions found'
      : term || activeCategory !== 'all'
        ? `Showing ${visibleEntries.length} of ${faqs.length} questions`
        : `Showing all ${faqs.length} questions`

  return (
    <div className="faqs-page" ref={containerRef}>
      <FaqHero searchTerm={searchTerm} onSearchChange={setSearchTerm} onClear={() => setSearchTerm('')} />
      <FaqStatsRibbon />

      <section className="faqs" id="faq-list">
        <div className="wrap faq-lay">
          <FaqSidebar activeCategory={activeCategory} onSelectCategory={setActiveCategory} />
          <div>
            <div className="tools">
              <span id="fcount">{countLabel}</span>
              <button type="button" onClick={toggleExpandAll} disabled={visibleEntries.length === 0}>
                {allVisibleOpen ? 'Collapse all' : 'Expand all'}
              </button>
            </div>

            {faqCategories.map((cat) => (
              <FaqGroup
                key={cat.key}
                icon={groupIcons[cat.key]}
                label={cat.label}
                entries={visibleEntries.filter((e) => e.category === cat.key)}
                openIds={openIds}
                onToggle={toggleItem}
                searchTerm={searchTerm}
                registerRef={registerRef}
              />
            ))}

            {visibleIds.size === 0 && (
              <div className="none on">
                <div className="ibox">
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
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>
                <h3>No matching questions</h3>
                <p>Try a different keyword, or ask us directly &mdash; we&rsquo;re happy to help.</p>
                <a href={emailHref} className="btn btn-a">
                  Ask a Question <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      <FaqHelpCards />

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
