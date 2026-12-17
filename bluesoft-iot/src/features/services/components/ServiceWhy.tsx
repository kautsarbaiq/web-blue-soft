import { Link } from 'react-router-dom'
import { siteIcons } from '@/assets/icons/siteIcons'
import { InlineSvg } from '@/components/common/InlineSvg'
import type { ServiceData } from '../types/service.types'

interface ServiceWhyProps {
  data: ServiceData
}

const engagementModels = [
  { icon: siteIcons['ribbon.projects'], title: 'Fixed-scope project', desc: 'Clear deliverables, timeline and price — ideal for well-defined needs.' },
  { icon: siteIcons['ribbon.engineers'], title: 'Dedicated team', desc: 'A long-term squad that works as an extension of your own.' },
  {
    icon: {
      viewBox: '0 0 24 24',
      icon: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>',
    },
    title: 'Ongoing partnership',
    desc: 'Retainer-based enhancement and support once you are live.',
  },
]

export function ServiceWhy({ data }: ServiceWhyProps) {
  return (
    <section className="sec band" id="why">
      <div className="wrap">
        <div className="rv">
          <span className="eyebrow">{data.whyEyebrow}</span>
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
            Talk to an Expert <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
          </Link>
        </div>
        <div className="art rv">
          <div className="glass">
            <h4>Flexible Engagement Models</h4>
            <p>Choose the way of working that suits your project and budget.</p>
            {engagementModels.map((model) => (
              <div className="em" key={model.title}>
                <span className="ibox">
                  <InlineSvg className="ic" {...model.icon} />
                </span>
                <div>
                  <b>{model.title}</b>
                  <span>{model.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
