import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'
import { hwwIcons } from '../icons'

const principles = [
  {
    icon: hwwIcons.target,
    title: 'Radical Transparency',
    desc: 'You get live access to the backlog, builds and budget. No surprises, no black boxes — just honest status and plain language.',
  },
  {
    icon: hwwIcons.refresh,
    title: 'Iterate and Adapt',
    desc: 'Short feedback loops let us change direction quickly when users or markets teach us something new.',
  },
  {
    icon: hwwIcons.shieldCheck,
    title: 'Secure by Default',
    desc: 'Threat modelling, encryption and least-privilege access are part of the design, not an afterthought before launch.',
  },
  {
    icon: siteIcons['why.team'],
    title: 'One Team Mindset',
    desc: 'Your people and ours work as a single team with shared goals, shared tools and open channels.',
  },
  {
    icon: hwwIcons.concentric,
    title: 'Outcomes over Output',
    desc: 'We measure success by business results — adoption, efficiency and revenue — not by the number of features shipped.',
  },
  {
    icon: siteIcons['servicesMega.uiUx'],
    title: 'Built to Scale',
    desc: 'Modular, cloud-native foundations mean the product you launch today can grow without a rewrite tomorrow.',
  },
]

export function Principles() {
  return (
    <section className="sec" id="principles">
      <div className="wrap center">
        <span className="eyebrow">Our Principles</span>
        <h2 className="title">The Values Behind Every Project</h2>
        <p className="lead">
          Six commitments guide how we plan, build and communicate &mdash; whatever the size of the project.
        </p>
        <div className="cards" style={{ textAlign: 'left' }}>
          {principles.map((item, i) => (
            <article className="card rv" key={item.title}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <div className="ibox">
                <InlineSvg className="ic" {...item.icon} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
