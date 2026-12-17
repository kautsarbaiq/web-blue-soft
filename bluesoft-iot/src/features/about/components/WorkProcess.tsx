import { InlineSvg } from '@/components/common/InlineSvg'
import { SplitText } from '@/components/common/SplitText'
import { siteIcons } from '@/assets/icons/siteIcons'

const steps = [
  { icon: siteIcons['why.team'], title: 'Listen', desc: 'We start by understanding your goals, users and constraints.' },
  { icon: siteIcons['mission.vision'], title: 'Plan', desc: 'Scope, architecture and a realistic roadmap you can sign off.' },
  { icon: siteIcons['glance.engineering'], title: 'Build', desc: 'Agile sprints with demos, code review and automated testing.' },
  { icon: siteIcons['careers.grow'], title: 'Grow', desc: 'Launch, monitor and keep improving long after go-live.' },
]

export function WorkProcess() {
  return (
    <section className="sec alt" id="approach">
      <div className="wrap center">
        <span className="pill">Our Work Process</span>
        <h2 className="title">
          <SplitText text="Simple, transparent and built around you" />
        </h2>
        <ol className="flow">
          {steps.map((step, i) => (
            <li className="rv" key={step.title}>
              <div className="disc">
                <InlineSvg className="ic" {...step.icon} />
                <span>{i + 1}</span>
              </div>
              {i < steps.length - 1 && (
                <svg className="swoop" viewBox="0 0 120 50" aria-hidden="true">
                  <path d="M4 18C34 2 78 6 110 34M110 34l-3-15M110 34l-16-2" />
                </svg>
              )}
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
