import type { ReactNode } from 'react'
import type { FaqEntry } from '../data/faqs'
import { FaqAccordionItem } from './FaqAccordionItem'

interface FaqGroupProps {
  icon: ReactNode
  label: string
  entries: FaqEntry[]
  openIds: Set<number>
  onToggle: (id: number) => void
  searchTerm: string
  registerRef: (id: number, el: HTMLDivElement | null) => void
}

export function FaqGroup({ icon, label, entries, openIds, onToggle, searchTerm, registerRef }: FaqGroupProps) {
  if (entries.length === 0) return null

  return (
    <div className="fgroup">
      <div className="ghead">
        <span className="gico">{icon}</span>
        <h2>{label}</h2>
        <span className="gct">
          {entries.length} question{entries.length === 1 ? '' : 's'}
        </span>
      </div>
      {entries.map((entry) => (
        <FaqAccordionItem
          key={entry.id}
          entry={entry}
          isOpen={openIds.has(entry.id)}
          onToggle={onToggle}
          searchTerm={searchTerm}
          registerRef={registerRef}
        />
      ))}
    </div>
  )
}
