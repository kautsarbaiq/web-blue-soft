import { InlineSvg } from '@/components/common/InlineSvg'
import type { SiteIcon } from '@/assets/icons/siteIcons'
import { hwwIcons } from '../icons'

interface Phase {
  title: string
  icon: SiteIcon
  duration: string
  desc: string
  items: string[]
  outcome: string
}

const phases: Phase[] = [
  {
    title: 'Discover & Define',
    icon: hwwIcons.search,
    duration: '1–2 weeks',
    desc: 'We start by listening. Workshops with your stakeholders and users turn a broad idea into a clear, measurable scope.',
    items: [
      'Stakeholder and user interviews',
      'Goals, KPIs and success criteria',
      'Technical and risk assessment',
      'Prioritised feature backlog',
    ],
    outcome: 'Project brief, scope document and a realistic estimate.',
  },
  {
    title: 'Design & Architect',
    icon: hwwIcons.pencil,
    duration: '2–3 weeks',
    desc: 'Before development begins we validate the experience and the foundations so that expensive changes are caught early.',
    items: [
      'UX flows, wireframes and clickable prototypes',
      'System and data architecture',
      'Cloud, IoT and integration planning',
      'Security and compliance review',
    ],
    outcome: 'Approved prototype, architecture blueprint and delivery roadmap.',
  },
  {
    title: 'Develop in Sprints',
    icon: hwwIcons.code,
    duration: '2-week sprints',
    desc: 'Cross-functional squads build in short iterations. You see working software at the end of every sprint, not at the end of the project.',
    items: [
      'Sprint planning with a shared backlog',
      'Peer-reviewed code in version control',
      'CI pipelines with automated tests',
      'Sprint demo and feedback session',
    ],
    outcome: 'Working, demo-ready increments and a live progress board.',
  },
  {
    title: 'Test & Secure',
    icon: hwwIcons.flask,
    duration: 'Continuous',
    desc: 'Quality is built into every sprint, then verified again before release through structured QA and security testing.',
    items: [
      'Unit, integration and end-to-end tests',
      'Performance and load testing',
      'Vulnerability scanning and code analysis',
      'User acceptance testing with your team',
    ],
    outcome: 'Test reports, security findings log and a release-ready build.',
  },
  {
    title: 'Deploy & Launch',
    icon: hwwIcons.rocket,
    duration: '1 week',
    desc: 'Automated, repeatable releases take your product live smoothly, with a rollback plan ready if it is ever needed.',
    items: [
      'Infrastructure as code and CI/CD release',
      'Staged rollout and data migration',
      'Monitoring, alerting and logging set-up',
      'Team training and handover documents',
    ],
    outcome: 'Live product, runbooks and documentation.',
  },
  {
    title: 'Support & Evolve',
    icon: hwwIcons.focus,
    duration: 'Ongoing',
    desc: 'Launch is the start of the journey. We monitor, maintain and improve the product as your users and business grow.',
    items: [
      'Proactive monitoring and incident response',
      'Security patches and dependency updates',
      'Usage analytics and improvement roadmap',
      'Flexible SLA-based support plans',
    ],
    outcome: 'Monthly health report and a prioritised improvement plan.',
  },
]

export function PhaseTimeline() {
  return (
    <section className="sec alt" id="phases">
      <div className="wrap center">
        <span className="eyebrow">Step by Step</span>
        <h2 className="title">Our Six-Phase Delivery Process</h2>
        <p className="lead">
          Each phase has clear activities, owners and deliverables, so you always know where we are and what comes
          next.
        </p>
        <div className="phases">
          {phases.map((phase, i) => (
            <div className="ph rv" key={phase.title}>
              <div className="dot">{String(i + 1).padStart(2, '0')}</div>
              <div className="box">
                <div className="hd">
                  <span className="ibox">
                    <InlineSvg className="ic" {...phase.icon} />
                  </span>
                  <div>
                    <h3>{phase.title}</h3>
                    <span className="dur">
                      <InlineSvg className="ic" {...hwwIcons.clock} /> {phase.duration}
                    </span>
                  </div>
                </div>
                <p>{phase.desc}</p>
                <ul>
                  {phase.items.map((item) => (
                    <li key={item}>
                      <InlineSvg className="ic" {...hwwIcons.check} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="out">
                  <b>You receive:</b> {phase.outcome}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
