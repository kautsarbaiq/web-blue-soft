import { useEffect, useRef, useState } from 'react'
import { SplitText } from '@/components/common/SplitText'
import { useInView } from '@/hooks/useInView'
import { prefersReducedMotion } from '../hooks/useCanvasLoop'

const STEP_MS = 1300

const steps = [
  { title: 'Sense', text: 'A sensor on the machine measures heat and vibration.', art: <MotorArt /> },
  { title: 'Connect', text: 'An edge gateway collects the readings and sends them on securely.', art: <GatewayArt /> },
  { title: 'Understand', text: 'AI compares them with normal behaviour and spots the change.', art: <PatternArt /> },
  { title: 'Act', text: 'The right person gets an alert before the machine stops.', art: <PhoneArt /> },
]

/** Follows one sensor reading from the machine to the phone, one step at a time. */
export function SignalSection() {
  const flow = useRef<HTMLOListElement>(null)
  const inView = useInView(flow, 0.2)
  const [active, setActive] = useState(() => (prefersReducedMotion() ? steps.length - 1 : 0))
  const [held, setHeld] = useState(false)

  useEffect(() => {
    if (!inView || held || prefersReducedMotion()) return
    const timer = setTimeout(() => setActive((active + 1) % steps.length), STEP_MS)
    return () => clearTimeout(timer)
  }, [active, held, inView])

  return (
    <section className="sec home-signal" id="how-it-connects">
      <div className="wrap">
        <div className="head">
          <h2 className="title">
            <SplitText text="From a machine reading to an alert on your phone" />
          </h2>
          <p className="lead">See how one signal travels through a connected system.</p>
        </div>
        <ol
          className={`signal${inView ? '' : ' paused'}`}
          ref={flow}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
          onPointerLeave={() => setHeld(false)}
        >
          {steps.map((step, i) => (
            <li key={step.title} className={i === active ? 'on' : i < active ? 'past' : undefined}>
              <div className="art">{step.art}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function MotorArt() {
  return (
    <svg viewBox="0 0 220 140" aria-hidden="true">
      <path className="soft" d="M48 112h112v10H48z" />
      <rect className="tone" x="58" y="48" width="92" height="64" rx="12" />
      <path className="cut" d="M82 58v44M98 58v44M114 58v44" />
      <rect className="ink" x="150" y="72" width="26" height="14" rx="3" />
      <g className="fan">
        <circle className="paper" cx="58" cy="80" r="26" />
        <path className="tone" d="M58 80c-4-9-3-17 0-21 6 4 7 13 0 21zm0 0c10-1 17 3 20 7-6 5-15 2-20-7zm0 0c-5 9-12 13-17 13-1-7 6-13 17-13z" />
      </g>
      <rect className="ink" x="100" y="34" width="26" height="16" rx="4" />
      <circle className="ping" cx="113" cy="42" r="12" />
      <circle className="lamp" cx="113" cy="42" r="4" />
    </svg>
  )
}

function GatewayArt() {
  return (
    <svg viewBox="0 0 220 140" aria-hidden="true">
      <path className="wire" d="M6 98h48M166 98h48" />
      <path className="ink-line" d="M78 72V38M142 72V38" />
      <path className="wave w1" d="M98 40a17 17 0 0 1 24 0" />
      <path className="wave w2" d="M90 30a28 28 0 0 1 40 0" />
      <path className="wave w3" d="M82 20a40 40 0 0 1 56 0" />
      <rect className="tone" x="54" y="70" width="112" height="52" rx="12" />
      <rect className="paper" x="68" y="84" width="44" height="24" rx="5" />
      <circle className="led l1" cx="128" cy="96" r="4" />
      <circle className="led l2" cx="140" cy="96" r="4" />
      <circle className="led l3" cx="152" cy="96" r="4" />
    </svg>
  )
}

function PatternArt() {
  return (
    <svg viewBox="0 0 220 140" aria-hidden="true">
      <rect className="paper" x="22" y="16" width="176" height="108" rx="14" />
      <path className="soft" d="M36 66h148v30H36z" />
      <path className="trace" pathLength="1" d="M36 82l14-8 14 12 14-10 14 9 14-8 14 7 12-50 14 52 12-10 12 6 14-4" />
      <circle className="spot" cx="132" cy="34" r="12" />
    </svg>
  )
}

function PhoneArt() {
  return (
    <svg viewBox="0 0 220 140" aria-hidden="true">
      <rect className="ink" x="74" y="8" width="72" height="126" rx="14" />
      <rect className="paper" x="80" y="16" width="60" height="110" rx="8" />
      <path className="soft" d="M88 82h44v8H88zM88 98h30v8H88z" />
      <g className="note">
        <rect className="tone" x="40" y="34" width="140" height="38" rx="10" />
        <path className="cut" d="M56 46v11M56 63v.5" />
        <text x="70" y="50">Motor too hot</text>
        <text className="dim" x="70" y="64">Check bearing</text>
      </g>
    </svg>
  )
}
