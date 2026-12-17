import { Link } from 'react-router-dom'
import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'
import type { CaseStudy } from '../types/caseStudy.types'

interface CaseStudyCardProps {
  study: CaseStudy
  hidden: boolean
  reversed: boolean
}

export function CaseStudyCard({ study, hidden, reversed }: CaseStudyCardProps) {
  const classes = ['cs', 'rv']
  if (reversed) classes.push('rev')
  if (hidden) classes.push('hide')

  return (
    <article className={classes.join(' ')}>
      <div className="cs-art">
        <span className="no">{study.no}</span>
        <span className="ind">{study.industry}</span>
        <InlineSvg
          className="scene sx"
          viewBox={study.scene.viewBox}
          icon={study.scene.icon}
          role="img"
          aria-label={study.sceneLabel}
        />
      </div>
      <div className="cs-body">
        <div className="cs-meta">
          <span>
            <InlineSvg className="ic" {...siteIcons['csMeta.location']} /> {study.location}
          </span>
          <span>
            <InlineSvg className="ic" {...siteIcons['csMeta.duration']} /> {study.duration}
          </span>
          <span>
            <InlineSvg className="ic" {...siteIcons['csMeta.client']} /> {study.client}
          </span>
        </div>
        <h3>{study.title}</h3>
        <div className="blk">
          <h6>The Challenge</h6>
          <p>{study.challenge}</p>
        </div>
        <div className="blk">
          <h6>Our Solution</h6>
          <p>{study.solution}</p>
        </div>
        <div className="res">
          {study.results.map((result) => (
            <div key={result.label}>
              <b>{result.value}</b>
              <span>{result.label}</span>
            </div>
          ))}
        </div>
        <p className="quote">
          &ldquo;{study.quote}&rdquo;
          <small>&mdash; {study.quoteAuthor}</small>
        </p>
        <div className="tags">
          {study.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <Link to="/contact" className="more">
          Discuss a similar project <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
        </Link>
      </div>
    </article>
  )
}
