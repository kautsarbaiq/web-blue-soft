import { InlineSvg } from '@/components/common/InlineSvg'
import { hwwIcons } from '../icons'

const feats = [
  {
    icon: hwwIcons.message,
    title: 'Dedicated Project Manager',
    desc: 'One accountable point of contact who keeps scope, schedule and risks visible.',
  },
  {
    icon: hwwIcons.calendar,
    title: 'Predictable Cadence',
    desc: 'Fixed meeting rhythm so your team always knows what is happening next.',
  },
  {
    icon: hwwIcons.doc,
    title: 'Documented Decisions',
    desc: 'Every key decision, change request and release note is recorded and shared.',
  },
]

const rhythm = [
  { when: 'Day 1', title: 'Sprint Planning', desc: 'Agree the sprint goal and commit to a clear set of backlog items.' },
  { when: 'Daily', title: '15-min Stand-up', desc: 'Share progress, surface blockers and keep everyone aligned.' },
  { when: 'Day 9', title: 'Backlog Refinement', desc: 'Prepare and estimate upcoming work with your product owner.' },
  { when: 'Day 10', title: 'Demo & Review', desc: 'See working software and give feedback that shapes the next sprint.' },
  { when: 'Day 10', title: 'Retrospective', desc: 'Reflect on what to improve in our process and tooling.' },
]

export function Collaboration() {
  return (
    <section className="sec band" id="collaboration">
      <div className="wrap">
        <div className="rv">
          <span className="eyebrow">Collaboration</span>
          <h2 className="title">You Are Part of the Team, Every Step of the Way</h2>
          <p className="lead">
            Predictable rituals and open communication keep projects moving and keep you in control of priorities.
          </p>
          <div className="feats">
            {feats.map((f) => (
              <div className="f" key={f.title}>
                <span className="ibox">
                  <InlineSvg className="ic" {...f.icon} />
                </span>
                <div>
                  <b>{f.title}</b>
                  <span>{f.desc}</span>
                </div>
              </div>
            ))}
          </div>
          <a href="/contact" className="btn btn-a">
            Start a Project <InlineSvg className="ic" {...hwwIcons.arrowRight} />
          </a>
        </div>
        <div className="rhythm rv">
          <div className="eyebrow" style={{ marginBottom: '.4rem' }}>
            A Typical 2-Week Sprint
          </div>
          {rhythm.map((r) => (
            <div className="r" key={`${r.when}-${r.title}`}>
              <div className="when">{r.when}</div>
              <div>
                <b>{r.title}</b>
                <span className="d">{r.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
