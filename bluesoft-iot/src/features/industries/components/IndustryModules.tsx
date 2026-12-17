import { Link } from 'react-router-dom'
import { siteIcons } from '@/assets/icons/siteIcons'
import { InlineSvg } from '@/components/common/InlineSvg'
import type { IndustryData } from '../types/industry.types'

interface IndustryModulesProps {
  data: IndustryData
}

export function IndustryModules({ data }: IndustryModulesProps) {
  return (
    <section className="sec alt" id="modules">
      <div className="wrap center">
        <span className="eyebrow">What We Build</span>
        <h2 className="title">{data.modulesTitle}</h2>
        <p className="lead">{data.modulesLead}</p>
        <div className="cards">
          {data.modules.map((module, index) => (
            <article className="card rv" key={module.title}>
              <span className="num">{String(index + 1).padStart(2, '0')}</span>
              <div className="ibox">
                <InlineSvg className="ic" {...module.icon} />
              </div>
              <h3>{module.title}</h3>
              <p>{module.desc}</p>
              <Link to="/contact" className="more">
                Learn more <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
