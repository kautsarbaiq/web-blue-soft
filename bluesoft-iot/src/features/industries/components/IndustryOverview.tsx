import { Link } from 'react-router-dom'
import { siteIcons } from '@/assets/icons/siteIcons'
import { InlineSvg } from '@/components/common/InlineSvg'
import type { IndustryData } from '../types/industry.types'

interface IndustryOverviewProps {
  data: IndustryData
}

export function IndustryOverview({ data }: IndustryOverviewProps) {
  return (
    <section className="sec" id="overview">
      <div className="wrap about">
        <div className="abt-img rv">
          <InlineSvg className="ind-overview-ic" {...data.heroIcon} />
          <div className="badge">
            <b>10+</b>
            <span>Modules &amp; Capabilities</span>
          </div>
        </div>
        <div className="rv">
          <span className="eyebrow">{data.overviewEyebrow}</span>
          <h2 className="title">{data.overviewTitle}</h2>
          {data.overviewParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <ul className="checks">
            {data.overviewChecks.map((check) => (
              <li key={check}>
                <InlineSvg className="ic" {...siteIcons['misc.check']} /> {check}
              </li>
            ))}
          </ul>
          <Link to="/contact" className="btn btn-a">
            Discuss Your Project <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
          </Link>
        </div>
      </div>
    </section>
  )
}
