import type { ReactNode } from 'react'
import './CommunityScene.css'

type At = { x: number; y?: number }

/** Data modules of a decorative (non-scannable) visitor pass; the three finder squares are drawn separately. */
const passRows = [
  '00000101000',
  '00000011000',
  '00000100000',
  '00000110000',
  '00000010000',
  '10110101101',
  '01101011010',
  '00000101101',
  '00000110110',
  '00000011011',
  '00000101101',
]
const finders = [
  [0, 0],
  [49, 0],
  [0, 49],
] as const

const terraces = [
  { x: 2, roof: '#7FA3E6', door: 'var(--accent)' },
  { x: 68, roof: '#6A90DC', door: '#F08A1D' },
  { x: 134, roof: '#7FA3E6', door: '#17A86B' },
  { x: 200, roof: '#6A90DC', door: 'var(--accent)' },
  { x: 646, roof: '#7FA3E6', door: '#F08A1D' },
  { x: 712, roof: '#6A90DC', door: 'var(--accent)' },
  { x: 778, roof: '#7FA3E6', door: '#17A86B' },
]
const trees = [
  { x: -186, size: 1.15 },
  { x: -18, size: 1 },
  { x: 466, size: 0.95 },
  { x: 560, size: 0.85 },
  { x: 636, size: 1.1 },
  { x: 862, size: 1.1 },
]
const clouds = [
  { x: -70, y: 52 },
  { x: 216, y: 34 },
  { x: 664, y: 60 },
]

/** A window whose light comes on at its own moment of the shared loop. */
function Window({ x, y = 0, w = 16, h = 17, seed }: At & { w?: number; h?: number; seed: number }) {
  const turn = (seed * 7) % 5
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="1.5" fill="#A9C2EE" />
      {turn > 0 && <rect width={w} height={h} rx="1.5" className={`com-lit com-lit-${turn}`} />}
      <path d={`M${w / 2} 0V${h}`} stroke="#fff" strokeWidth="1.5" />
    </g>
  )
}

function Terrace({ x, roof, door, seed }: At & { roof: string; door: string; seed: number }) {
  return (
    <g transform={`translate(${x} 204)`}>
      <rect width="66" height="98" fill="#fff" />
      <path d="M65.5 0V98" stroke="#D3E0F6" strokeWidth="1.5" />
      <path d="M-3 2L9 -32H57L69 2Z" fill={roof} />
      <path d="M15 2V-10L33 -25 51 -10V2Z" fill="#fff" />
      <path d="M11 -7L33 -26 55 -7" fill="none" stroke="#4F78C9" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="33" cy="-9" r="4.5" fill="#A9C2EE" />
      <Window x={10} y={14} seed={seed} />
      <Window x={40} y={14} seed={seed + 1} />
      <path d="M0 44H66" stroke="#DCE8FB" strokeWidth="4" />
      <Window x={37} y={58} w={21} h={20} seed={seed + 3} />
      <rect x="9" y="57" width="19" height="41" rx="2" fill={door} />
      <circle cx="24" cy="78" r="1.6" fill="#fff" />
      <path d="M5 55H32" stroke="#4F78C9" strokeWidth="4" strokeLinecap="round" />
    </g>
  )
}

function Block({ x, y = 0, cols, floors }: At & { cols: number; floors: number }) {
  const w = cols * 32 + 14
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${w - 40} -16H${w - 14}V0H${w - 40}Z`} fill="#9DB9EC" />
      <rect width={w} height={302 - y} fill="#EDF3FE" />
      <rect x={w - 12} width="12" height={302 - y} fill="#D6E3FA" />
      <rect x="-4" y="-5" width={w + 8} height="9" rx="2" fill="#5E86D6" />
      {Array.from({ length: floors }, (_, f) => (
        <g key={f} transform={`translate(0 ${17 + f * 34})`}>
          {Array.from({ length: cols }, (_, c) => (
            <Window key={c} x={9 + c * 31} w={19} h={18} seed={f * 3 + c * 2 + 1} />
          ))}
          <path d={`M4 23H${w - 16}`} stroke="#B4C6E6" strokeWidth="3" />
        </g>
      ))}
    </g>
  )
}

function Tree({ x, size, i }: At & { size: number; i: number }) {
  return (
    <g transform={`translate(${x} 308) scale(${size})`}>
      <g className="com-tree" style={{ animationDelay: `${i * -0.7}s` }}>
        <path d="M0 0V-44M0 -22L10 -34" stroke="#7C8FB5" strokeWidth="5" strokeLinecap="round" />
        <circle cx="-13" cy="-46" r="17" fill="#4DBB8B" />
        <circle cx="14" cy="-48" r="18" fill="#3BAF7D" />
        <circle cx="0" cy="-66" r="20" fill="#5FC79A" />
        <circle cx="-5" cy="-71" r="8" fill="#8ADBB7" />
      </g>
    </g>
  )
}

function LampPost({ x }: At) {
  return (
    <g transform={`translate(${x} 318)`}>
      <path d="M22 -116L52 0H-8Z" className="com-pool" />
      <path d="M0 0V-112Q0 -122 10 -122H24" fill="none" stroke="#3D5485" strokeWidth="4" strokeLinecap="round" />
      <path d="M-5 0V-9H5V0Z" fill="#3D5485" />
      <rect x="12" y="-123" width="21" height="7" rx="3.5" fill="var(--accent2)" />
    </g>
  )
}

function Wheel({ x }: At) {
  return (
    <g transform={`translate(${x} -15)`}>
      <circle r="15" fill="#13244D" />
      <g className="com-wheel">
        <circle r="9.5" fill="#E6EEFC" />
        {[0, 72, 144, 216, 288].map((a) => (
          <path key={a} d="M0 -2V-8.5" transform={`rotate(${a})`} stroke="#6F86B4" strokeWidth="3.5" strokeLinecap="round" />
        ))}
      </g>
      <circle r="2.5" fill="#13244D" />
    </g>
  )
}

function Car() {
  return (
    <g className="com-car">
      <ellipse cx="86" cy="0" rx="88" ry="5" fill="#0B1F44" opacity=".2" />
      <path
        d="M8 -11C3 -12 2 -18 2 -29C2 -40 5 -45 15 -47L25 -49C36 -66 46 -74 63 -74H91C107 -74 117 -66 130 -49L151 -45C165 -42 171 -35 171 -23C171 -15 168 -11 162 -11Z"
        fill="var(--accent)"
      />
      <path d="M2 -27H171C171 -15 168 -11 162 -11H8C3 -12 2 -18 2 -27Z" fill="#1655CC" />
      <path d="M34 -49C43 -62 51 -67.5 63 -67.5H75V-49Z" fill="#D5E6FF" />
      <path d="M81 -67.5H91C103 -67.5 111 -61 120 -49H81Z" fill="#D5E6FF" />
      <path d="M88 -49C88 -56 92 -58 96 -58S104 -56 104 -49Z" fill="#17A86B" />
      <circle cx="97" cy="-61" r="5" fill="#8A5A3C" />
      <path d="M81 -67.5H91L84 -49H81Z" fill="#fff" opacity=".55" />
      <path d="M78 -49V-16M123 -47V-40" stroke="#0F46AD" strokeWidth="1.6" />
      <path d="M62 -41H71M103 -41H112" stroke="#BBD3FF" strokeWidth="3" strokeLinecap="round" />
      <path d="M112 -49H122V-43H116Q112 -43 112 -49Z" fill="#1655CC" />
      <path d="M155 -40C163 -38 167 -35 168.5 -29H159C155 -31 154 -35 155 -40Z" fill="#FFF0CC" />
      <path d="M3 -41H11V-31H2Z" fill="#B93A22" />
      <path d="M3 -41H11V-31H2Z" className="com-brake" />
      <path d="M20 -11A18 18 0 0 1 56 -11ZM116 -11A18 18 0 0 1 152 -11Z" fill="#0B1F44" />
      <Wheel x={38} />
      <Wheel x={134} />
    </g>
  )
}

function GuardHouse() {
  return (
    <g transform="translate(324 318)">
      <rect x="-4" y="-5" width="82" height="7" rx="2" fill="#8DA3CC" />
      <rect width="74" height="86" y="-90" fill="#fff" />
      <rect x="62" width="12" height="86" y="-90" fill="#DCE8FB" />
      <rect y="-28" width="74" height="24" fill="var(--accent)" />
      <rect x="7" y="-76" width="52" height="42" rx="3" fill="#BFD6FB" />
      <g className="com-guard">
        <path d="M18 -34C18 -45 24 -48 32 -48S46 -45 46 -34Z" fill="#24407D" />
        <circle cx="32" cy="-56" r="8" fill="#C68B63" />
        <path d="M23.5 -58C23 -67 41 -67 40.5 -58H20Z" fill="var(--ink)" />
      </g>
      <path d="M12 -38L30 -74H38L20 -38Z" fill="#fff" opacity=".35" />
      <rect x="4" y="-37" width="58" height="5" rx="2" fill="#8DA3CC" />
      <rect x="-9" y="-112" width="92" height="24" rx="4" fill="var(--ink)" />
      <text x="37" y="-95" textAnchor="middle" className="com-sign">Gate 1</text>
      <path d="M64 -112V-128" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="64" cy="-130" r="4" fill="var(--accent)" />
      <circle cx="64" cy="-130" r="9" className="com-ping" />
    </g>
  )
}

function Jogger() {
  return (
    <g transform="translate(20 315)">
      <g className="com-jog">
        <g className="com-jog-body">
          <path d="M0 -19V-2" className="com-limb back" stroke="#16305F" />
          <path d="M0 -33V-21" className="com-limb front" stroke="#C68B63" strokeWidth="4" />
          <path d="M0 -19V-2" className="com-limb front" stroke="#24407D" />
          <path d="M-1 -32L0 -19" stroke="#F08A1D" strokeWidth="10" strokeLinecap="round" />
          <path d="M0 -33V-21" className="com-limb back" stroke="#C68B63" strokeWidth="4" />
          <circle cx="-2" cy="-44" r="6" fill="#C68B63" />
          <path d="M-7 -46C-7 -53 5 -53 5 -44Z" fill="var(--ink)" />
        </g>
      </g>
    </g>
  )
}

function Camera() {
  return (
    <g transform="translate(317 198)">
      <path d="M0 10V4" stroke="#3D5485" strokeWidth="5" strokeLinecap="round" />
      <g className="com-camera">
        <path d="M-14 0L-150 -44V44Z" className="com-cone" />
        <rect x="-17" y="-7" width="30" height="14" rx="4" fill="#fff" stroke="var(--ink)" strokeWidth="2.5" />
        <rect x="-21" y="-5" width="6" height="10" rx="1.5" fill="var(--ink)" />
        <circle cx="6" r="2.5" className="com-rec" />
      </g>
    </g>
  )
}

function Pass() {
  return (
    <g className="com-pass">
      <path d="M147 112L157 130 167 112Z" fill="#fff" stroke="var(--accent)" strokeWidth="2" />
      <path d="M157 136V177" className="com-stem" />
      <rect width="222" height="114" rx="16" fill="#fff" stroke="var(--accent)" strokeWidth="2" />
      <path d="M148.5 113H165.5" stroke="#fff" strokeWidth="3" />
      <g transform="translate(16 18)" fill="var(--ink)">
        {passRows.flatMap((row, y) =>
          [...row].map((on, x) => on === '1' && <rect key={`${x}-${y}`} x={x * 7} y={y * 7} width="7.2" height="7.2" />),
        )}
        {finders.map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <rect x="2" y="2" width="24" height="24" rx="3" fill="#fff" stroke="var(--ink)" strokeWidth="4" />
            <rect x="9" y="9" width="10" height="10" rx="1.5" />
          </g>
        ))}
        <g className="com-scan">
          <rect x="-7" y="-26" width="91" height="26" className="com-scan-trail" />
          <rect x="-7" width="91" height="4" rx="2" fill="var(--accent)" />
        </g>
      </g>
      <text x="107" y="34" className="com-strong">Visitor pass</text>
      <text x="107" y="54" className="com-soft">Aina, Unit 12</text>
      <g transform="translate(106 67)">
        <rect width="102" height="30" rx="15" fill="#DCE8FB" />
        <text x="51" y="20.5" textAnchor="middle" className="com-pill">Scanning</text>
        <g className="com-granted">
          <rect width="102" height="30" rx="15" fill="#11784C" />
          <text x="51" y="20.5" textAnchor="middle" className="com-pill on">Access OK</text>
        </g>
      </g>
    </g>
  )
}

function Row({ y, label, children }: { y: number; label: string; children: ReactNode }) {
  return (
    <g transform={`translate(10 ${y})`}>
      <rect width="138" height="42" rx="11" fill="#EDF3FE" />
      <text x="12" y="26" className="com-soft dark">{label}</text>
      {children}
    </g>
  )
}

function Phone() {
  return (
    <g transform="translate(456 20)">
      <rect x="7" y="9" width="158" height="276" rx="26" fill="#0B1F44" opacity=".12" />
      <rect width="158" height="276" rx="26" fill="var(--ink)" />
      <rect x="5" y="5" width="148" height="266" rx="21" fill="#fff" />
      <rect x="57" y="11" width="44" height="7" rx="3.5" fill="var(--ink)" />
      <text x="20" y="46" className="com-strong">My home</text>
      <text x="20" y="65" className="com-soft">Unit 12</text>

      <rect x="10" y="80" width="138" height="86" rx="13" fill="#fff" stroke="#C5D5F2" strokeWidth="1.5" />
      <circle cx="34" cy="104" r="14" fill="#DCE8FB" />
      <circle cx="34" cy="100" r="5" fill="var(--accent)" />
      <path d="M25 113C25 104 43 104 43 113Z" fill="var(--accent)" />
      <text x="56" y="101" className="com-strong">Aina</text>
      <text x="56" y="118" className="com-soft">Visitor</text>
      <g transform="translate(20 128)">
        <rect width="118" height="28" rx="14" fill="#FFEBCB" />
        <text x="59" y="19" textAnchor="middle" className="com-pill warm">Expected</text>
        <g className="com-arrived">
          <rect width="118" height="28" rx="14" fill="#11784C" />
          <text x="59" y="19" textAnchor="middle" className="com-pill on">Arrived</text>
        </g>
      </g>

      <Row y={174} label="Porch light">
        <rect x="97" y="11" width="34" height="20" rx="10" fill="#A9BCDF" />
        <rect x="97" y="11" width="34" height="20" rx="10" className="com-toggle-on" />
        <circle cx="121" cy="21" r="7.5" className="com-knob" />
      </Row>
      <Row y={221} label="Front door">
        <path d="M107 20V16A5.5 5.5 0 0 1 118 16V20" fill="none" stroke="var(--accent)" strokeWidth="3" />
        <rect x="103" y="19" width="19" height="14" rx="3.5" fill="var(--accent)" />
      </Row>

      <g className="com-banner">
        <rect x="-13" y="27" width="184" height="56" rx="16" fill="#0B1F44" opacity=".14" />
        <rect x="-13" y="22" width="184" height="56" rx="16" fill="#fff" stroke="#17A86B" strokeWidth="2" />
        <circle cx="14" cy="50" r="16" fill="#17A86B" />
        <path d="M7 50L12 55.5 21.5 45" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="39" y="46" className="com-strong">Visitor arrived</text>
        <text x="39" y="65" className="com-soft">Aina at Gate 1</text>
      </g>
    </g>
  )
}

export function CommunityScene() {
  return (
    <svg
      viewBox="0 0 640 420"
      className="scn"
      role="img"
      aria-label="A visitor's pass is scanned at a residential gate, the barrier lifts, and the resident is notified"
    >
      {clouds.map(({ x, y }, i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path
            d="M0 22C-14 22 -14 4 0 5C3 -11 27 -13 32 1C44 -5 60 4 56 14C55 19 51 22 46 22Z"
            fill="#fff"
            className="com-cloud"
            style={{ animationDelay: `${i * -2.5}s` }}
          />
        </g>
      ))}

      <path
        d="M-400 302V190H-330V150H-262V206H-206V170H-140V302ZM-20 302V136H30V108H84V150H140V122H204V164H262V130H300V302ZM452 302V120H520V92H590V140H650V112H716V158H790V126H850V180H930V150H1040V302Z"
        fill="#D3E1F9"
      />
      <Block x={-158} y={132} cols={4} floors={5} />
      <Block x={290} y={92} cols={5} floors={6} />
      {terraces.map((t, i) => (
        <Terrace key={t.x} {...t} seed={i * 2 + 1} />
      ))}

      <rect x="-400" y="300" width="1440" height="20" fill="#DDE8F8" />
      <rect x="-400" y="296" width="1440" height="9" rx="4" fill="#6CC79F" />
      {trees.map((t, i) => (
        <Tree key={t.x} {...t} i={i} />
      ))}

      <rect x="-400" y="318" width="1440" height="6" fill="#F7FAFF" />
      <rect x="-400" y="323" width="1440" height="84" fill="#93A9D2" />
      <path d="M-400 358H1040" stroke="#fff" strokeWidth="4" strokeDasharray="30 22" opacity=".8" />
      <rect x="-400" y="405" width="1440" height="7" fill="#F7FAFF" />
      <rect x="-400" y="411" width="1440" height="200" fill="#BFE3D1" />

      <LampPost x={-74} />
      <LampPost x={418} />
      <LampPost x={690} />
      <Jogger />
      <GuardHouse />

      <g transform="translate(270 318)">
        <rect x="-13" y="-58" width="26" height="58" rx="5" fill="#24407D" />
        <rect x="-11" y="-26" width="16" height="18" rx="4" fill="#13244D" />
        <circle cx="-3" cy="-17" r="5.5" fill="#F0603A" />
        <circle cx="-3" cy="-17" r="5.5" className="com-go" />
      </g>

      <g transform="translate(60 386) scale(1.14)">
        <Car />
      </g>
      <Camera />

      <path d="M320 412V376M313 368V374Q313 378 320 378T327 374V368" fill="none" stroke="#24407D" strokeWidth="5" strokeLinecap="round" />
      <g transform="translate(270 282)">
        <g className="com-arm">
          <rect x="-2" y="-5.5" width="104" height="11" rx="4" fill="#fff" stroke="#D44B27" strokeWidth="1.5" />
          {[10, 36, 62, 88].map((x) => (
            <rect key={x} x={x} y="-5" width="13" height="10" fill="#F0603A" />
          ))}
        </g>
        <circle r="8" fill="var(--ink)" />
        <circle r="3" fill="#fff" />
      </g>

      <path d="M388 182C390 112 414 78 440 70" pathLength="100" className="com-signal" />
      <Phone />
      <g transform="translate(26 104)">
        <Pass />
      </g>
    </svg>
  )
}
