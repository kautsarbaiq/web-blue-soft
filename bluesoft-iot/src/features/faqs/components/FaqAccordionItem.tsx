import type { FaqEntry } from '../data/faqs'
import { highlightMatch } from '../utils/highlightMatch'

interface FaqAccordionItemProps {
  entry: FaqEntry
  isOpen: boolean
  onToggle: (id: number) => void
  searchTerm: string
  registerRef: (id: number, el: HTMLDivElement | null) => void
}

export function FaqAccordionItem({ entry, isOpen, onToggle, searchTerm, registerRef }: FaqAccordionItemProps) {
  const qId = `q${entry.id}`
  const aId = `a${entry.id}`
  const number = String(entry.id).padStart(2, '0')

  return (
    <div className={`qa${isOpen ? ' open' : ''}`} ref={(el) => registerRef(entry.id, el)}>
      <h3>
        <button
          className="q"
          type="button"
          aria-expanded={isOpen}
          aria-controls={aId}
          id={qId}
          onClick={() => onToggle(entry.id)}
        >
          <span className="qn">{number}</span>
          <span className="qt">{highlightMatch(entry.question, searchTerm)}</span>
          <span className="qi">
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
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </span>
        </button>
      </h3>
      <div className="a" id={aId} role="region" aria-labelledby={qId}>
        <div>
          <p>{highlightMatch(entry.answer, searchTerm)}</p>
        </div>
      </div>
    </div>
  )
}
