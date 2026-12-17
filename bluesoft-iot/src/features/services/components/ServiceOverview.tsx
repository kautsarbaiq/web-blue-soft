import { Link } from 'react-router-dom'
import { siteIcons } from '@/assets/icons/siteIcons'
import { InlineSvg } from '@/components/common/InlineSvg'
import type { ServiceData } from '../types/service.types'

interface ServiceOverviewProps {
  data: ServiceData
}

export function ServiceOverview({ data }: ServiceOverviewProps) {
  return (
    <section className="sec" id="overview">
      <div className="wrap about">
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
        <div className="abt-img rv">
          <div className="facts">
            <span className="eyebrow">{data.factsEyebrow}</span>
            {data.factsRows.map((row) => (
              <div className="row" key={row.label}>
                <span>{row.label}</span>
                <b>{row.value}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
