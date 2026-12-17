import { InlineSvg } from '@/components/common/InlineSvg'
import { storyIcons } from '../icons'
import type { ClientStory } from '../types/story.types'

interface StoryCardProps {
  story: ClientStory
  hidden: boolean
}

const GRADIENTS = ['linear-gradient(140deg,var(--hero1),var(--hero2))', 'linear-gradient(140deg,#0a1b3d,#14407f)', 'linear-gradient(140deg,#06142e,#1a3a7a)']

export function StoryCard({ story, hidden }: StoryCardProps) {
  const gradient = GRADIENTS[Number(story.no) % GRADIENTS.length]

  return (
    <article className={`cs rv${hidden ? ' hide' : ''}`} id={`story-${story.no}`}>
      <div className="th" style={{ background: gradient }}>
        <span className="no">{story.no}</span>
        <span className="ico">
          <InlineSvg className="ic" {...storyIcons[story.iconKey]} />
        </span>
        <span className="ind">{story.industry}</span>
      </div>
      <div className="bd">
        <div className="meta">
          <span>{story.client}</span>
          <span>{story.location}</span>
        </div>
        <h3>{story.title}</h3>
        <div className="cx">
          <h6>The challenge</h6>
          <p>{story.challenge}</p>
          <h6>How we worked</h6>
          <p>{story.approach}</p>
        </div>
        <div className="mets">
          {story.metrics.map((metric) => (
            <div key={metric.label}>
              <b>{metric.value}</b>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
        <div className="tl">
          <div className="bar">
            <i style={{ flex: story.timeline.discover }} title={`Discover: ${story.timeline.discover} wk`} />
            <i className="p1" style={{ flex: story.timeline.design }} title={`Design: ${story.timeline.design} wk`} />
            <i className="p2" style={{ flex: story.timeline.build }} title={`Build: ${story.timeline.build} wk`} />
            <i className="p3" style={{ flex: story.timeline.launch }} title={`Launch: ${story.timeline.launch} wk`} />
          </div>
          <div className="leg">
            <span>
              <b className="d0" />
              Discover {story.timeline.discover}w
            </span>
            <span>
              <b className="d1" />
              Design {story.timeline.design}w
            </span>
            <span>
              <b className="d2" />
              Build {story.timeline.build}w
            </span>
            <span>
              <b className="d3" />
              Launch {story.timeline.launch}w
            </span>
          </div>
        </div>
        <div className="tg">
          <span className="sv">{story.category}</span>
          {story.tags.map((tag) => (
            <em key={tag}>{tag}</em>
          ))}
        </div>
        <blockquote>
          <div className="stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <InlineSvg className="ic" key={i} {...storyIcons.star} />
            ))}
          </div>
          <p>&ldquo;{story.quote}&rdquo;</p>
          <div className="who">
            <div className="av">{story.authorInitials}</div>
            <div>
              <b>{story.author}</b>
              <span>{story.role}</span>
            </div>
          </div>
        </blockquote>
      </div>
    </article>
  )
}
