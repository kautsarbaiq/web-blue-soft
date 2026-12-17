import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'

const perks = [
  {
    icon: siteIcons['careers.grow'],
    title: 'Career growth',
    desc: 'Mentoring, certifications and a visible path to technical or team leadership.',
  },
  {
    icon: siteIcons['careers.flexible'],
    title: 'Flexible work',
    desc: 'Hybrid and remote-friendly schedules, built on trust and real ownership.',
  },
  {
    icon: siteIcons['careers.culture'],
    title: 'Honest culture',
    desc: 'A small, senior team that shares knowledge openly and avoids office politics.',
  },
  {
    icon: siteIcons['careers.stack'],
    title: 'Modern stack',
    desc: 'Ship real AI, IoT and cloud work &mdash; not legacy maintenance.',
  },
]

export function CareerPerks() {
  return (
    <section className="sec band">
      <div className="wrap">
        <div className="rv">
          <span className="eyebrow">Why Bluesoft</span>
          <h2 className="title">What It&rsquo;s Like to Work Here</h2>
          <p className="lead">
            We keep teams small and give engineers real ownership &mdash; here is what that means day to day.
          </p>
        </div>
        <div className="rv">
          <div className="perks">
            {perks.map((perk) => (
              <div className="perk" key={perk.title}>
                <span className="ibox">
                  <InlineSvg className="ic" {...perk.icon} />
                </span>
                <b>{perk.title}</b>
                <span>{perk.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
