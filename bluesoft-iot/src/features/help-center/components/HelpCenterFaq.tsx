import { forwardRef, useMemo, useState } from 'react'
import { helpCenterCategories, helpCenterFaqs, type HelpCenterCategory } from '../data/faqs'

interface HelpCenterFaqProps {
  activeCategory: HelpCenterCategory | 'all'
  onCategoryChange: (category: HelpCenterCategory | 'all') => void
  searchTerm: string
}

export const HelpCenterFaq = forwardRef<HTMLDivElement, HelpCenterFaqProps>(function HelpCenterFaq(
  { activeCategory, onCategoryChange, searchTerm },
  ref,
) {
  const [openIds, setOpenIds] = useState<Set<number>>(new Set())

  const term = searchTerm.trim().toLowerCase()

  const visible = useMemo(
    () =>
      helpCenterFaqs.filter((item) => {
        const matchesCategory = activeCategory === 'all' || item.category === activeCategory
        const matchesTerm = !term || `${item.question} ${item.answer}`.toLowerCase().includes(term)
        return matchesCategory && matchesTerm
      }),
    [activeCategory, term],
  )

  function toggle(id: number) {
    setOpenIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <section className="sec alt" id="faq" ref={ref}>
      <div className="wrap center rv">
        <span className="eyebrow">Answers</span>
        <h2 className="title">Frequently Asked Questions</h2>
        <p className="lead">Quick answers to the questions we hear most. Can&rsquo;t find yours? Contact support below.</p>

        <div className="hc-tabs" role="tablist">
          {helpCenterCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={activeCategory === cat.id ? 'on' : undefined}
              onClick={() => onCategoryChange(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="hc-faq">
          {visible.map((item) => {
            const isOpen = openIds.has(item.id)
            return (
              <div className={`hc-q${isOpen ? ' open' : ''}`} key={item.id}>
                <button type="button" aria-expanded={isOpen} onClick={() => toggle(item.id)}>
                  <span>
                    <small>{item.categoryLabel}</small>
                    {item.question}
                  </span>
                  <span className="pm">
                    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </span>
                </button>
                <div className="hc-a">
                  <div>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {visible.length === 0 ? (
          <div className="hc-empty on">
            <b>No matching answers found</b>
            Try a different keyword, or send your question to our support team below.
          </div>
        ) : null}
      </div>
    </section>
  )
})
