import { Link } from 'react-router-dom'
import { siteIcons } from '@/assets/icons/siteIcons'
import { InlineSvg } from '@/components/common/InlineSvg'
import type { IndustryData } from '../types/industry.types'

interface IndustryWhyProps {
  data: IndustryData
}

export function IndustryWhy({ data }: IndustryWhyProps) {
  return (
    <section className="sec band" id="why">
      <div className="wrap">
        <div className="rv">
          <span className="eyebrow">Why Bluesoft</span>
          <h2 className="title">{data.whyTitle}</h2>
          <p className="lead">{data.whyLead}</p>
          <div className="feats">
            {data.whyFeats.map((feat) => (
              <div className="f" key={feat.title}>
                <span className="ibox">
                  <InlineSvg className="ic" {...feat.icon} />
                </span>
                <div>
                  <b>{feat.title}</b>
                  <span>{feat.desc}</span>
                </div>
              </div>
            ))}
          </div>
          <Link to="/contact" className="btn btn-a">
            Start a Project <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
          </Link>
        </div>
        <div className="art rv">
          <div className="ind-art">
            <div className="ind-art-badge">
              <InlineSvg className="ic" {...data.heroIcon} />
            </div>
            <div className="ind-art-chips">
              {data.whyFeats.map((feat) => (
                <div className="ind-art-chip" key={feat.title}>
                  <InlineSvg className="ic" {...feat.icon} />
                  <span>{feat.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
