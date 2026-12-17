import './TransportScene.css'

type Building = [x: number, y: number, w: number, h: number, roof?: 'blue' | 'sand']

const loop = (shift: number) =>
  `M${150 + shift} 330H130A40 40 0 0 1 90 290V125A40 40 0 0 1 130 85H247Q265 85 278 98L357 177Q370 190 370 208V290A40 40 0 0 1 330 330H${150 + shift}`
const across = (shift: number) => `M${-180 - shift} 215H${820 - shift}`
const corner = (shift: number) => `M${860 + shift} 330H560A40 40 0 0 0 520 370V${520 - shift}`

// The trailer follows the same road a fixed distance behind the cab, so the truck bends in corners.
const GAP = 33

const trips = [
  { id: 'b', path: across },
  { id: 'c', path: corner },
  { id: 'a', path: loop },
]

const roads = [
  'M-400 85H1040',
  'M-400 215H1040',
  'M-400 330H1040',
  'M90-100V520',
  'M520 215V520',
  'M262 85L370 193V520',
  // The routes themselves, so junctions are rounded where trucks turn
  loop(0),
  corner(0),
]

const buildings: Building[] = [
  [-200, 2, 62, 50], [-104, -8, 62, 58, 'blue'], [-28, 8, 88, 42],
  [-104, 246, 64, 50], [-24, 246, 78, 50, 'sand'],
  [-110, 362, 80, 50, 'blue'], [-14, 362, 70, 50],
  [124, 248, 38, 46, 'blue'], [176, 248, 40, 46],
  [186, 112, 46, 34], [246, 124, 40, 46, 'sand'],
  [400, 364, 44, 46], [456, 364, 34, 46, 'blue'],
  [556, 246, 54, 50, 'blue'], [624, 246, 44, 50], [684, 246, 70, 50, 'sand'],
  [556, 364, 70, 46], [640, 364, 48, 46, 'sand'], [702, 364, 60, 46, 'blue'],
  [652, 114, 40, 66], [704, 114, 60, 66, 'blue'],
  [652, -4, 92, 56],
]

const trees: [number, number, number][] = [
  [334, 250, 11], [336, 278, 13], [330, 302, 9],
  [-96, 190, 9], [-70, 186, 12], [-40, 190, 9], [36, 120, 10],
  [358, 372, 9], [346, 396, 12], [118, 112, 9],
]

const speeds = ['0', '48', '52', '46']

const Truck = ({ id, path }: (typeof trips)[number]) => (
  <g className={`trn-truck trn-${id}`}>
    <g className="trn-drive" style={{ offsetPath: `path('${path(GAP)}')` }}>
      <circle className="trn-ping" r="22" />
      <circle className="trn-ping late" r="22" />
      <path className="trn-hitch" d="M16 0H27" />
      {[-19, -8].map(x => <path key={x} className="trn-dark" d={`M${x}-14h8v28h-8z`} />)}
      <rect className="trn-box" x="-24" y="-12.5" width="43" height="25" rx="3" />
      <path className="trn-rib" d="M-14-9V9M-5-9V9M4-9V9M13-9V9" />
    </g>
    <g className="trn-drive" style={{ offsetPath: `path('${path(0)}')` }}>
      <path className="trn-dark" d="M-7-13.5h8v27h-8zM6-15h3v30H6z" />
      <path className="trn-cab" d="M-9-12H7Q14-12 14-5V5Q14 12 7 12H-9Z" />
      <path className="trn-glass" d="M4-9Q9.5 0 4 9L8 9.5Q12.5 0 8-9.5Z" />
      <rect className="trn-shine" x="-6" y="-8" width="7" height="16" rx="2" />
    </g>
  </g>
)

const Check = ({ s = 1 }: { s?: number }) => (
  <path className="trn-check" transform={`scale(${s})`} d="M-7 0L-2 5.5L7.5-5" />
)

const Stop = ({ n, x, y }: { n: 1 | 2; x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse className="trn-pin-foot" rx="9" ry="3.5" />
    <path className="trn-pin" d="M0 0C-5-9-18-16-18-28A18 18 0 0 1 18-28C18-16 5-9 0 0Z" />
    <text className="trn-pin-n" y="-22" textAnchor="middle">{n}</text>
    <g className={`trn-done s${n}`}>
      <path className="trn-pin ok" d="M0 0C-5-9-18-16-18-28A18 18 0 0 1 18-28C18-16 5-9 0 0Z" />
      <g transform="translate(0 -28)"><Check s={1.2} /></g>
    </g>
  </g>
)

const Shop = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect className="trn-side" y="5" width={w} height={h} rx="5" />
    <rect className="trn-shop" width={w} height={h} rx="5" />
    <rect className="trn-shop-in" x="7" y="7" width={w - 14} height={h - 14} rx="3" />
  </g>
)

const Satellite = () => (
  <g transform="translate(330 34)">
    <g className="trn-sat">
      <g transform="rotate(-18)">
        <path className="trn-sat-arm" d="M-18 0H18" />
        {[-37, 15].map(x => (
          <g key={x}>
            <rect className="trn-sat-wing" x={x} y="-9" width="22" height="18" rx="2" />
            <path className="trn-sat-line" d={`M${x + 7.3}-9V9M${x + 14.6}-9V9M${x} 0h22`} />
          </g>
        ))}
        <rect className="trn-sat-body" x="-9" y="-12" width="18" height="24" rx="4" />
        <path className="trn-sat-dish" d="M-8 13Q0 22 8 13Z" />
      </g>
    </g>
  </g>
)

const TripCard = () => (
  <g transform="translate(410 12)">
    <rect className="trn-card-shade" x="0" y="5" width="218" height="168" rx="16" />
    <rect className="trn-card" width="218" height="168" rx="16" />
    <text className="trn-h" x="16" y="34">Trip 1</text>
    <g className="trn-way">
      <rect className="trn-pill" x="96" y="13" width="108" height="30" rx="15" />
      <text className="trn-pill-t" x="150" y="33.5" textAnchor="middle">On the way</text>
    </g>
    <g className="trn-delivered">
      <rect className="trn-pill ok" x="96" y="13" width="108" height="30" rx="15" />
      <text className="trn-pill-t" x="150" y="33.5" textAnchor="middle">Delivered</text>
    </g>

    <rect className="trn-track" x="28" y="66" width="162" height="6" rx="3" />
    <rect className="trn-bar" x="28" y="66" width="162" height="6" rx="3" />
    <circle className="trn-node start" cx="28" cy="69" r="9" />
    {([1, 2] as const).map(n => (
      <g key={n} transform={`translate(${28 + n * 81} 69)`}>
        <circle className="trn-node" r="11" />
        <text className="trn-node-n" y="5" textAnchor="middle">{n}</text>
        <g className={`trn-done s${n} mid`}><circle className="trn-node ok" r="11" /><Check s={.8} /></g>
      </g>
    ))}

    <rect className="trn-tile" x="12" y="94" width="104" height="62" rx="10" />
    <text className="trn-k" x="23" y="115">Speed</text>
    {speeds.map(v => <text key={v} className={`trn-v v${v}`} x="23" y="143">{v} km/h</text>)}
    <rect className="trn-tile" x="122" y="94" width="84" height="62" rx="10" />
    <text className="trn-k" x="133" y="115">Cargo</text>
    <text className="trn-v cool" x="133" y="143">3.8 °C</text>
    <text className="trn-v mild" x="133" y="143">4.2 °C</text>
  </g>
)

export function TransportScene() {
  return (
    <svg
      viewBox="0 0 640 420"
      className="scn trn"
      role="img"
      aria-label="City map with trucks tracked live by GPS while Trip 1 is delivered to two stops"
    >
      <rect className="trn-land" x="-400" y="-100" width="1440" height="620" />
      <path className="trn-park" d="M322 232H352V312H322ZM-130 176H-24V200H-130ZM340 350H352V430H332ZM106 102H170V128H106Z" />
      <path className="trn-bank" d="M-400 40C-120 60-20 146 90 150S236 178 252 236S290 400 322 520" />
      <path className="trn-river" d="M-400 40C-120 60-20 146 90 150S236 178 252 236S290 400 322 520" />
      <path className="trn-ripple" d="M-392 46C-112 66-16 152 90 156S228 184 244 238S282 400 314 520" />

      {roads.map(d => <path key={d} className="trn-road-edge" d={d} />)}
      {roads.map(d => <path key={d} className="trn-road" d={d} />)}
      <path className="trn-rail" d="M71 122V178M109 124V180M222 196H274M228 234H282M248 311H304M256 349H312" />

      {buildings.map(([x, y, w, h, roof = 'plain']) => (
        <g key={`${x} ${y}`}>
          <rect className="trn-side" x={x} y={y + 6} width={w} height={h} rx="4" />
          <rect className={`trn-roof ${roof}`} x={x} y={y} width={w} height={h} rx="4" />
          <rect className="trn-vent" x={x + 7} y={y + 7} width={w * .3} height="8" rx="2" />
        </g>
      ))}
      {trees.map(([x, y, r]) => <circle key={`${x} ${y}`} className="trn-tree" cx={x} cy={y} r={r} />)}

      <Shop x={122} y={10} w={66} h={46} />
      <Shop x={398} y={240} w={50} h={56} />
      <g transform="translate(130 356)">
        <rect className="trn-depot-side" y="6" width="122" height="46" rx="6" />
        <rect className="trn-depot" width="122" height="46" rx="6" />
        <text className="trn-depot-t" x="61" y="29" textAnchor="middle">Warehouse</text>
      </g>

      {trips.map(({ id, path }) => (
        <g key={id} className={`trn-${id}`}>
          <path className="trn-plan" d={path(0)} />
          <path className="trn-fill" d={path(0)} pathLength={100} />
        </g>
      ))}

      <rect className="trn-parcel p1" x="144" y="74" width="20" height="20" rx="3" />
      <rect className="trn-parcel p2" x="360" y="242" width="20" height="20" rx="3" />
      {trips.map(t => <Truck key={t.id} {...t} />)}

      <path className="trn-signal s1" d="M304 46Q236 34 196 72" />
      <path className="trn-signal s2" d="M336 58Q400 160 378 276" />
      <path className="trn-link" d="M366 28H408" />
      <Stop n={1} x={214} y={64} />
      <Stop n={2} x={474} y={290} />
      <Satellite />
      <TripCard />
    </svg>
  )
}
