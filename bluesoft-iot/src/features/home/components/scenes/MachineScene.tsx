import './MachineScene.css'

/** Spacing between parts on the belt; the CSS index keyframes move by this much. */
const PITCH = 104
const PRESS_X = 116
const BELT_Y = 330

const slots = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => PRESS_X + (from + i) * PITCH)

function gearPath(teeth: number, radius: number) {
  const step = (Math.PI * 2) / teeth
  const profile = [[-0.29, -4.5], [-0.14, 4.5], [0.14, 4.5], [0.29, -4.5]]
  const points = Array.from({ length: teeth }, (_, i) =>
    profile.map(([turn, depth]) => {
      const a = (i + turn) * step
      const r = radius + depth
      return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`
    }),
  ).flat()
  return `M${points.join('L')}Z`
}

const CHART = { width: 236, height: 68, mid: 37, limit: 20 }
/** Distance the vibration trace scrolls per loop; must match mch-scroll. */
const SCROLL = 700

const ramp = (t: number, from: number, to: number) => Math.min(1, Math.max(0, (t - from) / (to - from)))

/** Normal, then rising past the limit, then almost flat while the press is serviced. */
const amplitude = (t: number) => 1 + ramp(t, 0.25, 0.37) * 2.1 - ramp(t, 0.6, 0.64) * 2.95 + ramp(t, 0.75, 0.79) * 0.85

// The trace repeats every SCROLL units, so the scroll can restart unseen.
const vibration = Array.from({ length: (SCROLL + CHART.width) / 2 + 1 }, (_, i) => {
  const t = (((i * 2 - CHART.width) / SCROLL) + 1) % 1
  const wave = Math.sin(t * Math.PI * 2 * 43) * 7.2 + Math.sin(t * Math.PI * 2 * 19) * 2
  return `${i ? 'L' : 'M'}${i * 2} ${(CHART.mid + wave * amplitude(t)).toFixed(1)}`
}).join('')

const gears = [
  { x: -45, teeth: 12, radius: 27, className: 'mch-gear' },
  { x: 0, teeth: 8, radius: 18, className: 'mch-gear small' },
  { x: 45, teeth: 12, radius: 27, className: 'mch-gear' },
]

const wires = ['M236 100H294V146', 'M224 252H294V214', 'M338 180H362']

type State = 'ok' | 'warn' | 'service'

const pills: { state: State; label: string }[] = [
  { state: 'ok', label: 'Running' },
  { state: 'warn', label: 'Warning' },
  { state: 'service', label: 'Service' },
]

const cards: { state: State; title: string; note: string; icon: string }[] = [
  { state: 'ok', title: 'All clear', note: 'Every sensor in range', icon: 'M-8 0L-2.5 6L8 -6' },
  { state: 'warn', title: 'Maintenance due', note: 'Gear bearing, Press 01', icon: 'M0 -9V2M0 8V8.1' },
  { state: 'service', title: 'Service in progress', note: 'Replacing the bearing', icon: 'M-8 0H-7.9M0 0H.1M8 0H8.1' },
]

function Blank() {
  return (
    <>
      <rect x="-31" y="-13" width="62" height="13" rx="3" fill="#5B7FC7" />
      <rect x="-31" y="-13" width="62" height="5" rx="2.5" fill="#9DB9EE" />
    </>
  )
}

function Formed() {
  return (
    <>
      <path d="M-23 -8L-18 -26Q-17 -30 -13 -30H13Q17 -30 18 -26L23 -8Z" fill="#4CC9FF" />
      <path d="M6 -30H13Q17 -30 18 -26L23 -8H11Z" fill="#23A9E6" />
      <rect x="-31" y="-8" width="62" height="8" rx="2.5" fill="#1689C4" />
      <circle cx="-5" cy="-19" r="4.5" fill="#fff" />
    </>
  )
}

function Conveyor() {
  return (
    <g>
      {slots(-4, 8).map((x) => (
        <rect key={x} x={x + 46} y="350" width="12" height="52" fill="#8BA4D3" />
      ))}
      <rect x="-400" y="336" width="1440" height="34" fill="#C9D8F3" />
      <rect x="-400" y="366" width="1440" height="5" fill="#9DB4DF" />
      {Array.from({ length: 27 }, (_, i) => (
        <g key={i} transform={`translate(${-382 + i * 52} 353)`}>
          <g className="mch-roller">
            <circle r="11" fill="#fff" stroke="#6C8AC4" strokeWidth="3" />
            <path d="M-6 0H6" stroke="#6C8AC4" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
      ))}
      <rect x="-400" y={BELT_Y} width="1440" height="11" fill="var(--ink)" />
      <g className="mch-index">
        {Array.from({ length: 62 }, (_, i) => (
          <rect key={i} x={-504 + i * 26} y={BELT_Y + 4} width="10" height="3" rx="1.5" fill="#5F7DB8" />
        ))}
      </g>
    </g>
  )
}

function Products() {
  return (
    <g transform={`translate(0 ${BELT_Y})`}>
      <g className="mch-index">
        {slots(-5, -1).map((x) => (
          <g key={x} transform={`translate(${x} 0)`}><Blank /></g>
        ))}
        {slots(1, 8).map((x) => (
          <g key={x} transform={`translate(${x} 0)`}><Formed /></g>
        ))}
        <g transform={`translate(${PRESS_X} 0)`}>
          <g className="mch-before"><Blank /></g>
          <g className="mch-after"><Formed /></g>
        </g>
      </g>
    </g>
  )
}

function Press() {
  return (
    <g>
      <g transform={`translate(${PRESS_X} 0)`} className="mch-strike">
        <path d="M-46 320L-62 312M-46 327H-66M46 320L62 312M46 327H66" />
      </g>
      <g className="mch-ram">
        <rect x="102" y="80" width="28" height="140" fill="#DCE8FB" />
        <rect x="120" y="80" width="10" height="140" fill="#B4C6E6" />
        <rect x="58" y="208" width="116" height="18" rx="4" fill="#5B7FC7" />
        <path d="M74 226H158V252Q158 258 152 258H80Q74 258 74 252Z" fill="var(--ink)" />
        <rect x="84" y="238" width="64" height="6" rx="3" fill="var(--accent2)" />
      </g>

      <g className="mch-shake">
        <rect x="186" y="46" width="6" height="12" fill="#5B7FC7" />
        <g transform="translate(189 30)">
          <circle r="17" className="mch-halo" />
          <rect x="-14" y="-17" width="28" height="35" rx="6" fill="#fff" stroke="var(--ink)" strokeWidth="2.5" />
          <rect x="-10" y="-13" width="20" height="12" rx="3" fill="#F3DFBE" />
          <rect x="-10" y="-13" width="20" height="12" rx="3" fill="#F08A1D" className="mch-alerting" />
          <rect x="-10" y="2" width="20" height="12" rx="3" fill="#CBE9DC" />
          <rect x="-10" y="2" width="20" height="12" rx="3" fill="#17A86B" className="mch-healthy" />
        </g>

        <rect x="12" y="52" width="208" height="100" rx="12" fill="var(--accent)" />
        <path d="M12 140H220V140Q220 152 208 152H24Q12 152 12 140Z" fill="#1554CC" />
        <rect x="26" y="62" width="180" height="76" rx="9" fill="#EEF4FF" />
        <g transform="translate(116 100)">
          {gears.map(({ x, teeth, radius, className }, i) => (
            <g key={x} transform={`translate(${x} 0)`}>
              <g className={className}>
                {/* Half a tooth of offset lets the pinion mesh with its neighbours. */}
                <g transform={teeth === 8 ? 'rotate(22.5)' : undefined}>
                  <path d={gearPath(teeth, radius)} fill={teeth === 8 ? '#4CC9FF' : '#7FA3E6'} />
                  {i === 2 && <path d={gearPath(teeth, radius)} fill="#F08A1D" className="mch-alerting" />}
                  {teeth === 12 && [0, 120, 240].map((a) => (
                    <circle key={a} cx="14" r="5" transform={`rotate(${a})`} fill="#EEF4FF" />
                  ))}
                  <circle r={teeth === 8 ? 6 : 6.5} fill="#fff" stroke="var(--ink)" strokeWidth="3" />
                </g>
              </g>
            </g>
          ))}
          <g transform="translate(45 0)">
            <g className="mch-service">
              <g className="mch-wrench">
                <path
                  d="M-9 -15L-9 -2L0 4L9 -2V-15A17 17 0 0 1 8 15V66A8 8 0 0 1 -8 66V15A17 17 0 0 1 -9 -15Z"
                  fill="var(--ink)" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round"
                />
              </g>
            </g>
          </g>
        </g>
        <Sensor x={214} y={88} />
      </g>
      <Sensor x={202} y={240} />
    </g>
  )
}

function Sensor({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="24" height="24" rx="6" fill="var(--ink)" stroke="#fff" strokeWidth="2" />
      <circle cx="12" cy="12" r="5" fill="#4CC9FF" className="mch-led" />
    </g>
  )
}

function Network() {
  return (
    <g>
      {wires.map((d) => (
        <g key={d} className="mch-wire">
          <path d={d} />
          <path d={d} pathLength="100" className="mch-pulse mch-healthy" />
          <path d={d} pathLength="100" className="mch-pulse warm mch-alerting" />
        </g>
      ))}
      <text x="240" y="90" className="mch-note">Vibration</text>
      <text x="236" y="274" className="mch-note">Temp</text>
      <g transform="translate(250 146)">
        <rect width="88" height="68" rx="12" fill="var(--ink)" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={17 + i * 11} cy="15" r="3.5" fill="#3DDC97" className="mch-led" style={{ animationDelay: `${i * -0.375}s` }} />
        ))}
        <text x="13" y="39" className="mch-title light">Edge</text>
        <text x="13" y="56" className="mch-note light">Gateway</text>
      </g>
    </g>
  )
}

function Dashboard() {
  const { width, height, limit } = CHART
  return (
    <g transform="translate(364 14)">
      <rect y="5" width="264" height="200" rx="16" fill="#C3D4F2" />
      <rect width="264" height="200" rx="16" className="scn-panel" />
      <text x="16" y="28" className="mch-title">Press 01</text>
      {pills.map(({ state, label }) => (
        <g key={state} transform="translate(172 11)">
          <g className={`mch-pill ${state}`}>
            <rect width="78" height="25" rx="12.5" />
            <text x="39" y="17.5" textAnchor="middle">{label}</text>
          </g>
        </g>
      ))}

      <text x="16" y="55" className="mch-note">Vibration</text>
      <path d="M180 50H204" className="mch-limit" />
      <text x="212" y="55" className="mch-note warm">Limit</text>
      <rect x="14" y="62" width={width} height={height} rx="6" fill="#F0F5FE" />
      <rect x="14" y="62" width={width} height={limit} rx="6" fill="#FFF0DA" />
      <svg x="14" y="62" width={width} height={height}>
        <path d={vibration} className="mch-trace" />
      </svg>
      <svg x="14" y="62" width={width} height={limit}>
        <path d={vibration} className="mch-trace warm" />
      </svg>
      <path d={`M14 ${62 + limit}H${14 + width}`} className="mch-limit" />

      <g transform="translate(46 164)">
        <circle r="25" className="mch-ring" />
        <g transform="rotate(-90)">
          <circle r="25" pathLength="100" className="mch-ring value" />
          <circle r="25" pathLength="100" className="mch-ring value warm mch-alerting" />
        </g>
        <Reading x={0} y={5.5} healthy="86%" alerting="72%" anchor="middle" />
      </g>
      <text x="84" y="161" className="mch-title">OEE</text>
      <text x="84" y="180" className="mch-note">Target 85%</text>
      <path d="M170 146V184" stroke="#D5E1F5" strokeWidth="1.5" />
      <Reading x={184} y={161} healthy="58°C" alerting="71°C" />
      <text x="184" y="180" className="mch-note">Temp</text>
    </g>
  )
}

function Reading({ x, y, healthy, alerting, anchor }: { x: number; y: number; healthy: string; alerting: string; anchor?: 'middle' }) {
  return (
    <>
      <text x={x} y={y} textAnchor={anchor} className="mch-title mch-healthy">{healthy}</text>
      <text x={x} y={y} textAnchor={anchor} className="mch-title warm mch-alerting">{alerting}</text>
    </>
  )
}

function StatusCards() {
  return (
    <g transform="translate(364 231)">
      {cards.map(({ state, title, note, icon }) => (
        <g key={state} className={`mch-card ${state}`}>
          <rect width="264" height="58" rx="14" />
          <circle cx="32" cy="29" r="17" />
          <path d={icon} transform="translate(32 29)" />
          <text x="62" y="25" className="mch-title">{title}</text>
          <text x="62" y="44" className="mch-note">{note}</text>
        </g>
      ))}
    </g>
  )
}

export function MachineScene() {
  return (
    <svg
      viewBox="0 0 640 420"
      className="scn mch"
      role="img"
      aria-label="Smart production line: press sensors feed a live dashboard that flags maintenance before a breakdown"
    >
      {[-330, -210, -90, 668, 788, 908].map((x) => (
        <path key={x} d={`M${x} 40h84v150h-84zM${x + 42} 40v150M${x} 115h84`} className="mch-window" />
      ))}
      <rect x="-400" y="398" width="1440" height="200" fill="#C6D6F2" />
      <rect x="-400" y="398" width="1440" height="4" fill="#A9BFE6" />
      <rect x="24" y="140" width="30" height="262" fill="#9DB4DF" />
      <rect x="178" y="140" width="30" height="262" fill="#9DB4DF" />
      <path d="M24 140h9v262h-9zM178 140h9v262h-9z" fill="#B9CBEC" />
      <Conveyor />
      <rect x="4" y="376" width="224" height="26" rx="5" fill="#5B7FC7" />
      <Products />
      <Press />
      <Network />
      <Dashboard />
      <StatusCards />
    </svg>
  )
}
