import { Link } from 'react-router-dom'
import { InlineSvg } from '@/components/common/InlineSvg'
import { hwwIcons } from '../icons'

const checks = [
  'Clean, documented code',
  'You own the IP',
  'NDA-protected work',
  'Secure cloud environments',
  'Transparent reporting',
  'Post-launch warranty',
]

const gates = [
  { label: 'Peer code review', when: 'Every change' },
  { label: 'Automated test suite', when: 'Every commit' },
  { label: 'Static analysis & dependency scan', when: 'Every build' },
  { label: 'Penetration & load testing', when: 'Before release' },
  { label: 'Client acceptance sign-off', when: 'Every sprint' },
]

export function QualitySecurity() {
  return (
    <section className="sec alt" id="quality">
      <div className="wrap split">
        <div className="rv">
          <span className="eyebrow">Quality &amp; Security</span>
          <h2 className="title">Quality Gates Before Anything Reaches Your Users</h2>
          <p className="m">
            Every build passes through automated and human checks. If a gate fails, the release stops until the
            issue is fixed &mdash; no exceptions.
          </p>
          <p className="m">
            Our engineers follow secure coding standards and work in access-controlled environments, so your data
            and intellectual property stay protected throughout.
          </p>
          <ul className="checks">
            {checks.map((item) => (
              <li key={item}>
                <InlineSvg className="ic" {...hwwIcons.check} /> {item}
              </li>
            ))}
          </ul>
          <Link to="/contact" className="btn btn-a">
            Request a Process Walkthrough <InlineSvg className="ic" {...hwwIcons.arrowRight} />
          </Link>
        </div>
        <div className="gates rv">
          <h6>Our Release Quality Gates</h6>
          {gates.map((gate) => (
            <div className="g" key={gate.label}>
              <InlineSvg className="ic" {...hwwIcons.check} />
              {gate.label}
              <span>{gate.when}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
