import { useState } from 'react'
import { caseStudies, caseStudyFilters, type CaseStudyFilter } from '../data/caseStudies'
import { CaseStudyCard } from './CaseStudyCard'

function matchesFilter(study: (typeof caseStudies)[number], filter: CaseStudyFilter['key']) {
  return filter === 'all' || study.categories.includes(filter)
}

export function CaseStudiesList() {
  const [filter, setFilter] = useState<CaseStudyFilter['key']>('all')

  const visibleIndexById = new Map(
    caseStudies.filter((s) => matchesFilter(s, filter)).map((s, i) => [s.id, i]),
  )

  return (
    <section className="sec" id="stories">
      <div className="wrap center">
        <span className="eyebrow">Success Stories</span>
        <h2 className="title">Real Problems. Engineered Solutions. Measurable Impact.</h2>
        <p className="lead">
          A selection of recent engagements across agriculture, healthcare, education, retail, finance and
          logistics. Filter by capability to find work similar to yours.
        </p>

        <div className="filters" role="group" aria-label="Filter case studies">
          {caseStudyFilters.map((f) => (
            <button key={f.key} type="button" className={filter === f.key ? 'on' : undefined} onClick={() => setFilter(f.key)}>
              {f.label}
              <span className="n">{caseStudies.filter((s) => matchesFilter(s, f.key)).length}</span>
            </button>
          ))}
        </div>

        <div className="cslist">
          {caseStudies.map((study) => {
            const visibleIndex = visibleIndexById.get(study.id)
            return (
              <CaseStudyCard
                key={study.id}
                study={study}
                hidden={visibleIndex === undefined}
                reversed={visibleIndex !== undefined && visibleIndex % 2 === 1}
              />
            )
          })}
        </div>

        <p className="sec-note">Client details are anonymised under NDA. Detailed references are available on request.</p>
      </div>
    </section>
  )
}
