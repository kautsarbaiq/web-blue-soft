import { useState } from 'react'
import { clientStories } from '../data/stories'
import type { StoryCategory } from '../types/story.types'
import { StoryCard } from './StoryCard'

const filters: { label: string; value: StoryCategory | 'all' }[] = [
  { label: 'All Stories', value: 'all' },
  { label: 'AI & Machine Learning', value: 'AI & Machine Learning' },
  { label: 'Cloud & DevOps', value: 'Cloud & DevOps' },
  { label: 'Custom Software', value: 'Custom Software' },
  { label: 'Data & Analytics', value: 'Data & Analytics' },
  { label: 'IoT Solutions', value: 'IoT Solutions' },
  { label: 'Mobile Apps', value: 'Mobile Apps' },
]

export function StoryGrid() {
  const [active, setActive] = useState<StoryCategory | 'all'>('all')
  const visibleCount = clientStories.filter((s) => active === 'all' || s.category === active).length

  return (
    <section className="sec" id="stories">
      <div className="wrap center">
        <span className="eyebrow">Client Stories</span>
        <h2 className="title">17 Stories, One Consistent Way of Working</h2>
        <p className="lead">
          Every engagement below followed the same four phases. The bar on each card shows how the weeks were spent.
        </p>
        <div className="filters" role="group" aria-label="Filter by service">
          {filters.map((f) => (
            <button
              type="button"
              key={f.value}
              className={`chip${active === f.value ? ' on' : ''}`}
              onClick={() => setActive(f.value)}
            >
              {f.label}
              <sup>{f.value === 'all' ? clientStories.length : clientStories.filter((s) => s.category === f.value).length}</sup>
            </button>
          ))}
        </div>
        <div className="csgrid">
          {clientStories.map((story) => (
            <StoryCard key={story.id} story={story} hidden={active !== 'all' && story.category !== active} />
          ))}
        </div>
        <p className="empty" style={{ display: visibleCount ? 'none' : 'block' }}>
          No stories match this filter yet.
        </p>
        <p className="lead" style={{ marginTop: '2.4rem', fontSize: '.82rem' }}>
          Client names and figures shown are illustrative sample content.
        </p>
      </div>
    </section>
  )
}
