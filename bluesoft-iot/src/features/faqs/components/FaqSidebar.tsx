import { emailHref } from '@/config/company'
import { faqCategories, faqs, type FaqCategory } from '../data/faqs'

interface FaqSidebarProps {
  activeCategory: FaqCategory | 'all'
  onSelectCategory: (category: FaqCategory | 'all') => void
}

export function FaqSidebar({ activeCategory, onSelectCategory }: FaqSidebarProps) {
  function handleSelect(category: FaqCategory | 'all') {
    onSelectCategory(category)
    if (typeof window !== 'undefined' && window.innerWidth <= 980) {
      document.getElementById('faq-list')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <aside className="side">
      <h6>Browse by topic</h6>
      <div className="chips" role="group" aria-label="Filter by topic">
        <button
          type="button"
          className={`chip${activeCategory === 'all' ? ' on' : ''}`}
          onClick={() => handleSelect('all')}
        >
          All <b>{faqs.length}</b>
        </button>
        {faqCategories.map((cat) => (
          <button
            key={cat.key}
            type="button"
            className={`chip${activeCategory === cat.key ? ' on' : ''}`}
            onClick={() => handleSelect(cat.key)}
          >
            {cat.label} <b>{faqs.filter((f) => f.category === cat.key).length}</b>
          </button>
        ))}
      </div>
      <div className="help">
        <b>Still need help?</b>
        <span>Talk to an engineer, not a bot.</span>
        <a href={emailHref}>
          Email our team{' '}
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
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </a>
      </div>
    </aside>
  )
}
