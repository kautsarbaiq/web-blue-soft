import type { CSSProperties, ReactNode } from 'react'
import './AgentScene.css'

type Tool = { name: string; result: string; color: string; icon: ReactNode }

// Listed in the order the agent uses them; icons are drawn in a 24x24 box.
const TOOLS: Tool[] = [
  {
    name: 'Database', result: 'Found', color: '#1E6FFF',
    icon: <><ellipse cx="12" cy="5.5" rx="8" ry="3" /><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
  },
  {
    name: 'Calendar', result: 'Slot moved', color: '#F0603A',
    icon: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10.5h18M8 2.5V7M16 2.5V7M8 15.5h3" /></>,
  },
  {
    name: 'CRM', result: 'Updated', color: '#F08A1D',
    icon: <><circle cx="12" cy="7.5" r="4.5" /><path d="M3.5 21.5c.6-4.8 4-7 8.5-7s7.9 2.2 8.5 7" /></>,
  },
  {
    name: 'Email', result: 'Sent', color: '#17A86B',
    icon: <><rect x="2.5" y="4.5" width="19" height="15" rx="3" /><path d="m3.5 7 8.5 6.5L20.5 7" /></>,
  },
]
const PHASES = ['Ask', 'Think', 'Act', 'Done']

const CORE = { x: 360, y: 214 }
const CARD = { x: 466, w: 164, h: 78, step: 98, top: 24 }
const REQUEST = `M256 ${CORE.y}H310`
const REPLY = `M310 ${CORE.y}H256`

const wire = (i: number) => {
  const y = CARD.top + CARD.h / 2 + i * CARD.step
  return `M416 ${CORE.y}C448 ${CORE.y} 434 ${y} ${CARD.x} ${y}`
}
// Tool i runs the same keyframes i seconds later; negative so the loop is already in phase.
const turn = (i: number): CSSProperties => ({ animationDelay: `${i - 10}s` })

function Tick({ x, y, r = 10 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 10})`}>
      <circle r="10" fill="#17A86B" />
      <path d="m-4.5.3 3.2 3.2 6-6.6" className="agt-tick" />
    </g>
  )
}

function CardFace({ tool, state }: { tool: Tool; state: 'idle' | 'busy' | 'done' }) {
  const status = { idle: 'Ready', busy: 'Working', done: tool.result }[state]
  return (
    <>
      <rect width={CARD.w} height={CARD.h} rx="16" className={`agt-card ${state}`} />
      <rect x="11" y="17" width="44" height="44" rx="12" fill={state === 'idle' ? '#E6EEFB' : tool.color} />
      <g transform="translate(21 27)" className="agt-icon" stroke={state === 'idle' ? '#7FA3E6' : '#fff'}>{tool.icon}</g>
      <text x="64" y="35" className="agt-name">{tool.name}</text>
      <text x="64" y="56" className={`agt-status ${state}`}>{status}</text>
      {state === 'busy' && <g transform="translate(143 51)"><path d="M0-7A7 7 0 1 1-7 0" className="agt-spinner" /></g>}
      {state === 'done' && <Tick x={CARD.w - 10} y={8} r={11} />}
    </>
  )
}

function ToolCard({ tool, i }: { tool: Tool; i: number }) {
  return (
    <g transform={`translate(${CARD.x} ${CARD.top + i * CARD.step})`}>
      <g className="agt-bump" style={turn(i)}>
        <rect y="5" width={CARD.w} height={CARD.h} rx="16" className="agt-shadow" />
        <CardFace tool={tool} state="idle" />
        <g className="agt-run">
          <g className="agt-busy" style={turn(i)}><CardFace tool={tool} state="busy" /></g>
          <g className="agt-complete" style={turn(i)}><CardFace tool={tool} state="done" /></g>
        </g>
      </g>
    </g>
  )
}

function Wires() {
  return (
    <>
      <path d={REQUEST} className="agt-wire" />
      {TOOLS.map((t, i) => <path key={t.name} d={wire(i)} className="agt-wire" />)}
      <g className="agt-run">
        {TOOLS.map((t, i) => (
          <g key={t.name}>
            <path d={wire(i)} pathLength={1} className="agt-wire busy" style={turn(i)} />
            <path d={wire(i)} className="agt-wire done" style={turn(i)} />
          </g>
        ))}
      </g>
    </>
  )
}

function Pulse({ path, className, style }: { path: string; className: string; style?: CSSProperties }) {
  return (
    <g className={`agt-pulse ${className}`} style={{ offsetPath: `path('${path}')`, ...style }}>
      <circle r="12" opacity=".22" /><circle r="6.5" />
    </g>
  )
}

function Chat() {
  return (
    <g>
      <rect x="12" y="30" width="244" height="372" rx="22" className="agt-shadow" />
      <rect x="12" y="24" width="244" height="372" rx="22" className="agt-window" />
      <path d="M12 76V46a22 22 0 0 1 22-22h200a22 22 0 0 1 22 22v30Z" fill="var(--ink)" />
      <circle cx="42" cy="50" r="16" fill="var(--accent)" />
      <rect x="33" y="43" width="18" height="14" rx="5" fill="#fff" />
      <circle cx="38.5" cy="50" r="2" fill="var(--ink)" /><circle cx="45.5" cy="50" r="2" fill="var(--ink)" />
      <text x="68" y="55.5" className="agt-head">Assistant</text>
      <circle cx="234" cy="50" r="5" fill="#3DDC97" />

      <path d="M40 88h122a14 14 0 0 1 14 14v6a14 14 0 0 1-14 14H30a4 4 0 0 1-4-4v-16a14 14 0 0 1 14-14Z" fill="#EAF1FC" />
      <text x="38" y="110">How can I help?</text>

      <g className="agt-ask">
        <path d="M90 132h138a14 14 0 0 1 14 14v36a4 4 0 0 1-4 4H90a14 14 0 0 1-14-14v-26a14 14 0 0 1 14-14Z" fill="var(--accent)" />
        <text x="90" y="154" className="agt-mine">Move my viewing</text>
        <text x="90" y="175" className="agt-mine">to Friday</text>
      </g>

      <g className="agt-typing">
        <rect x="26" y="198" width="74" height="36" rx="16" fill="#EAF1FC" />
        {[0, 1, 2].map((i) => <circle key={i} cx={47 + i * 16} cy="216" r="4.5" className="agt-dot" style={{ animationDelay: `${i * 0.16 - 1}s` }} />)}
        <text x="110" y="221" className="agt-hint agt-working">Working on it</text>
      </g>

      <g className="agt-card-in">
        <rect x="26" y="198" width="216" height="134" rx="16" className="agt-confirm" />
        <rect x="38" y="212" width="48" height="54" rx="10" className="agt-leaf" />
        <path d="M38 231v-9a10 10 0 0 1 10-10h28a10 10 0 0 1 10 10v9Z" fill="#F0603A" />
        <path d="m53 247 6.5 6.5L72 241" className="agt-leaf-tick" />
        <text x="95" y="233">Viewing moved to</text>
        <text x="95" y="257" className="agt-when">Friday, 10:00</text>
        <path d="M38 282h192" stroke="#CFE6DC" strokeWidth="1.5" />
        <g className="agt-sent">
          <Tick x={50} y={307} r={11} />
          <text x="70" y="312.5" className="agt-ok">Confirmation sent</text>
        </g>
      </g>

      <rect x="26" y="346" width="216" height="38" rx="19" fill="#F3F7FE" stroke="#D5E1F5" />
      <text x="42" y="370" className="agt-hint">Type a message</text>
      <g className="agt-send">
        <circle cx="223" cy="365" r="14" fill="var(--accent)" />
        <path d="M223 371.5v-12m-5 4.8 5-5 5 5" className="agt-tick" />
      </g>
    </g>
  )
}

function Core() {
  return (
    <>
      <g transform={`translate(${CORE.x} ${CORE.y})`}>
        <circle r="56" fill="#fff" stroke="#C5D5F2" strokeWidth="1.5" />
        <g className="agt-think-ring">
          <circle r="50" className="agt-orbit" />
          <circle cx="50" r="5" fill="var(--accent2)" /><circle cx="-50" r="5" fill="#4CC9FF" />
        </g>
        <g className="agt-core">
          <circle r="42" fill="var(--accent)" />
          <circle r="42" fill="#17A86B" className="agt-core-done" />
          <path d="M0-21v-8" stroke="#fff" strokeWidth="3" /><circle cy="-31" r="4" fill="var(--accent2)" />
          <rect x="-29" y="-7" width="58" height="16" rx="6" fill="#B4C6E6" />
          <rect x="-24" y="-21" width="48" height="40" rx="13" fill="#fff" />
          <rect x="-18" y="-13" width="36" height="24" rx="9" fill="var(--ink)" />
          <g className="agt-eyes">
            <g className="agt-blink"><circle cx="-7.5" cy="-1" r="3.8" fill="#4CC9FF" /><circle cx="7.5" cy="-1" r="3.8" fill="#4CC9FF" /></g>
          </g>
          <path d="M-12 1.5a4.5 4.5 0 0 1 9 0M3 1.5a4.5 4.5 0 0 1 9 0" className="agt-smile" />
        </g>
      </g>

      <g className="agt-plan">
        <rect x="298" y="65" width="124" height="72" rx="16" className="agt-shadow" />
        <path d="M314 60h92a16 16 0 0 1 16 16v40a16 16 0 0 1-16 16h-38l-8 9-8-9h-38a16 16 0 0 1-16-16V76a16 16 0 0 1 16-16Z" className="agt-window" />
        <text x="360" y="84" textAnchor="middle" className="agt-name">4-step plan</text>
        <path d="M321 108h78" stroke="#C5D5F2" strokeWidth="2.5" />
        {TOOLS.map((t, i) => (
          <g key={t.name} transform={`translate(${321 + i * 26} 108)`}>
            <g className="agt-step" style={{ animationDelay: `${i * 0.3 - 10}s` }}><circle r="8" fill="#fff" stroke="var(--accent)" strokeWidth="2.5" /></g>
            <g className="agt-run"><g className="agt-complete" style={turn(i)}><Tick x={0} y={0} /></g></g>
          </g>
        ))}
      </g>

      <rect x="316" y="288" width="88" height="36" rx="18" fill="var(--ink)" />
      <rect x="316" y="288" width="88" height="36" rx="18" fill="#12875A" className="agt-phase agt-phase-3" />
      {PHASES.map((p, i) => <text key={p} x="360" y="312" textAnchor="middle" className={`agt-phase agt-phase-${i}`}>{p}</text>)}
    </>
  )
}

export function AgentScene() {
  return (
    <svg viewBox="0 0 640 420" className="scn" role="img" aria-label="An AI agent receives a chat request, plans the steps, updates four connected tools and confirms the new viewing time">
      <g fill="none" stroke="#fff" strokeWidth="2" opacity=".75">
        {[130, 215, 310, 415, 530].map((r) => <circle key={r} cx={CORE.x} cy={CORE.y} r={r} />)}
      </g>
      <Wires />
      <Pulse path={REQUEST} className="agt-request" />
      {TOOLS.map((t, i) => <Pulse key={t.name} path={wire(i)} className="agt-call" style={turn(i)} />)}
      <Pulse path={REPLY} className="agt-reply" />
      <Chat />
      <Core />
      {TOOLS.map((t, i) => <ToolCard key={t.name} tool={t} i={i} />)}
    </svg>
  )
}
