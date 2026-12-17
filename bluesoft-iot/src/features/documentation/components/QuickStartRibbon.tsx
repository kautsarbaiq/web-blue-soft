import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'

const items = [
  {
    icon: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>',
    title: 'Quick Start',
    desc: 'Create a project, get an API key and send your first request in under ten minutes.',
    href: '#quick-start',
    label: 'Read guide',
  },
  {
    icon: '<rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"></path>',
    title: 'Connect Devices',
    desc: 'Provision sensors and gateways, then stream telemetry over secure MQTT.',
    href: '#devices',
    label: 'Connect a device',
  },
  {
    icon: '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>',
    title: 'API Reference',
    desc: 'REST endpoints, request examples, errors and rate limits for every resource.',
    href: '#api-reference',
    label: 'Browse endpoints',
  },
]

export function QuickStartRibbon() {
  return (
    <section className="qs">
      <div className="wrap">
        <div className="cards">
          {items.map((item) => (
            <article className="card" key={item.title}>
              <div className="ibox">
                <InlineSvg className="ic" viewBox="0 0 24 24" icon={item.icon} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <a href={item.href} className="more">
                {item.label} <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
