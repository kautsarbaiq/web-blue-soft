import type { ReactNode } from 'react'
import './WarehouseScene.css'

type Colours = [top: string, left: string, right: string]
type Vec3 = [x: number, y: number, z: number]

/** Isometric projection: x runs right-down, y runs left-down, z is up. */
const iso = (x: number, y: number, z = 0) => `${((x - y) * 0.866).toFixed(1)},${((x + y) * 0.5 - z).toFixed(1)}`

const floor = (x: number, y: number, X: number, Y: number) => `${iso(x, y)} ${iso(X, y)} ${iso(X, Y)} ${iso(x, Y)}`

/** Point in a vehicle's own frame (x = forwards) turned to its heading: 0 faces +x, 90 faces +y. */
function turn(x: number, y: number, heading: number): [number, number] {
  const a = (heading * Math.PI) / 180
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]
}

/** How close to the viewer a point of a turned vehicle is. */
const nearness = (x: number, y: number, heading: number) => turn(x, y, heading)[0] + turn(x, y, heading)[1]

function mix(from: string, to: string, t: number) {
  const channel = (hex: string, i: number) => parseInt(hex.slice(i, i + 2), 16)
  return `rgb(${[1, 3, 5].map((i) => Math.round(channel(from, i) + (channel(to, i) - channel(from, i)) * t)).join(',')})`
}

interface BlockProps {
  at: Vec3
  size: [w: number, d: number, h: number]
  colours: Colours
  heading?: number
}

function Block({ at: [x, y, z], size: [w, d, h], colours: [top, left, right], heading = 0 }: BlockProps) {
  const corners = [
    [x, y],
    [x + w, y],
    [x + w, y + d],
    [x, y + d],
  ].map(([cx, cy]) => turn(cx, cy, heading))
  const at = (i: number, level: number) => iso(corners[i % 4][0], corners[i % 4][1], level)
  return (
    <>
      {[-90, 0, 90, 180].map((side, i) => {
        const normal = ((side + heading + 540) % 360) - 180
        if (normal <= -44 || normal >= 134) return null
        const light = Math.min(1, Math.max(0, normal / 90))
        return <polygon key={side} fill={mix(right, left, light)} points={`${at(i, z)} ${at(i + 1, z)} ${at(i + 1, z + h)} ${at(i, z + h)}`} />
      })}
      <polygon fill={top} points={[0, 1, 2, 3].map((i) => at(i, z + h)).join(' ')} />
    </>
  )
}

const CARTON: Colours = ['#F5C985', '#DDA65A', '#C08A42']
const TAPE: Colours = ['#FFE3B3', '#EFC382', '#D6A45F']
const PALLET: Colours = ['#C89A62', '#A67A46', '#8A6235']
const POST: Colours = ['#4B8DFF', '#2E6BE0', '#2254B8']
const BEAM: Colours = ['#FFC078', '#FF9F43', '#D97F28']
const DECK: Colours = ['#CBD9F2', '#B4C6E6', '#9DB3DC']
const DARK: Colours = ['#33457A', '#1F2D59', '#131E42']
const METAL: Colours = ['#A9B9D8', '#7F92B8', '#63769E']
const ORANGE: Colours = ['#FFC76B', '#FF9F43', '#DB8128']
const BLUE: Colours = ['#6FA8FF', '#2E7DFF', '#205FCB']

/** Boxed goods on a pallet, 26 deep and 34 wide, resting at `at`. */
function Pallet({ at: [x, y, z], heading = 0 }: { at: Vec3; heading?: number }) {
  return (
    <>
      <Block at={[x, y, z]} size={[26, 34, 5]} colours={PALLET} heading={heading} />
      <Block at={[x, y + 1, z + 5]} size={[26, 32, 23]} colours={CARTON} heading={heading} />
      <Block at={[x, y + 14, z + 22]} size={[26.2, 6, 6.2]} colours={TAPE} heading={heading} />
    </>
  )
}

const BAY = 62
const LEVEL = 48

interface RackProps {
  /** One string per level, one character per bay: 1 holds a pallet. */
  stock: string[]
  /** The long side follows x, or y when true. */
  sideways?: boolean
}

function Rack({ stock, sideways }: RackProps) {
  const bays = stock[0].length
  const block = (at: Vec3, [w, d, h]: BlockProps['size'], colours: Colours, key?: string) => (
    <Block key={key} at={sideways ? [at[1], at[0], at[2]] : at} size={sideways ? [d, w, h] : [w, d, h]} colours={colours} />
  )
  const posts = [...Array(bays + 1).keys()]
  return (
    <>
      {stock.map((level, n) => {
        const z = n * LEVEL
        const height = n === stock.length - 1 ? 34 : LEVEL
        return (
          <g key={z}>
            {posts.map((i) => block([i * BAY, 0, z], [4, 4, height], POST, `back${i}`))}
            {block([2, 0, z + 5], [bays * BAY, 30, 3], DECK)}
            {block([2, 30, z + 3], [bays * BAY, 3, 5], BEAM)}
            {posts.map((i) => (
              <g key={i}>
                {block([i * BAY, 30, z], [4, 4, height], POST)}
                {level[i] === '1' &&
                  // The same pallet, seen from the aisle this rack faces
                  (sideways ? (
                    <Pallet at={[5, i * BAY + 16, z + 8]} />
                  ) : (
                    <Pallet at={[-31, i * BAY + 16, z + 8]} heading={-90} />
                  ))}
              </g>
            ))}
          </g>
        )
      })}
    </>
  )
}

/** Tyre standing in the plane of the vehicle's side, thick enough to read from the front. */
function Wheel({ x, side, heading }: { x: number; side: 1 | -1; heading: number }) {
  const disc = (r: number, y: number) =>
    [...Array(14).keys()]
      .map((i) => {
        const a = (i / 14) * Math.PI * 2
        const [px, py] = turn(x + r * Math.cos(a), y, heading)
        return iso(px, py, 8 + r * Math.sin(a))
      })
      .join(' ')
  const near = nearness(0, side, heading) >= 0
  const layers = near ? [10, 12, 14, 16] : [16, 14, 12, 10]
  return (
    <>
      {layers.map((y) => (
        <polygon key={y} fill="#131E42" points={disc(8, y * side)} />
      ))}
      {near && <polygon fill="#B4C6E6" points={disc(3.6, 16.1 * side)} />}
    </>
  )
}

function Driver({ heading }: { heading: number }) {
  const [x, y] = turn(-3, 0, heading)
  const [cx, cy] = iso(x, y, 49).split(',').map(Number)
  return (
    <>
      <Block at={[-9, -7, 22]} size={[11, 14, 20]} colours={['#8FDDFF', '#4CC9FF', '#2BA6DD']} heading={heading} />
      <circle cx={cx} cy={cy} r="6" fill="#F2BE95" />
      <path d={`M${cx - 6.6} ${cy - 0.5}a6.6 6.6 0 0 1 13.2 0z`} fill="#fff" stroke="#C9D7F0" />
    </>
  )
}

const Blades = ({ heading }: { heading: number }) => (
  <>
    {[-11, 6].map((y) => (
      <Block key={y} at={[34, y, 1]} size={[28, 5, 2]} colours={METAL} heading={heading} />
    ))}
  </>
)

/** Forks point away from the viewer, so goods and mast sit behind the cab. */
const facesAway = (heading: number) => nearness(1, 0, heading) < 0

interface ForkliftProps {
  colours: Colours
  heading: number
  /** Animation classes for the moving fork carriage and what it carries. */
  carriage: string
  load: string
}

function Forklift({ colours, heading, carriage, load }: ForkliftProps) {
  const away = facesAway(heading)
  const block = (at: Vec3, size: BlockProps['size'], c: Colours) => <Block at={at} size={size} colours={c} heading={heading} />
  const wheels = [-18, 18].flatMap((x) => ([-1, 1] as const).map((side) => ({ x, side, near: nearness(x, side * 14, heading) })))
  const wheel = ({ x, side }: (typeof wheels)[number]) => <Wheel key={`${x}${side}`} x={x} side={side} heading={heading} />

  const cab: { near: number; node: ReactNode }[] = [
    { near: nearness(-20, 0, heading), node: block([-31, -14, 20], [20, 28, 14], colours) },
    { near: nearness(-3, 0, heading), node: <Driver heading={heading} /> },
    { near: nearness(16, 0, heading), node: block([13, -11, 20], [7, 22, 12], DARK) },
    ...[-21, 17].flatMap((x) => [-13, 10].map((y) => ({ near: nearness(x + 2, y + 1.5, heading), node: block([x, y, x < 0 ? 34 : 20], [3, 3, x < 0 ? 32 : 46], DARK) }))),
  ]

  const rails = (
    <>
      {[-13, 9].sort((a, b) => nearness(0, a, heading) - nearness(0, b, heading)).map((y) => (
        <Block key={y} at={[28, y, 2]} size={[4, 4, 76]} colours={DARK} heading={heading} />
      ))}
      {block([28, -13, 74], [4, 26, 4], DARK)}
    </>
  )
  const plate = block([32, -13, 1], [2, 26, 15], DARK)
  const goods = (
    <g className={load}>
      <Pallet at={[36, -17, 0]} heading={heading} />
    </g>
  )
  const mast = away ? (
    <>
      <g className={carriage}>
        {goods}
        {plate}
      </g>
      {rails}
    </>
  ) : (
    <>
      {rails}
      <g className={carriage}>
        {plate}
        <Blades heading={heading} />
        {goods}
      </g>
    </>
  )

  return (
    <>
      {away && mast}
      {wheels.filter((w) => w.near < 0).map(wheel)}
      {block([-31, -14, 7], [58, 28, 13], colours)}
      {wheels
        .filter((w) => w.near >= 0)
        .sort((a, b) => a.near - b.near)
        .map(wheel)}
      {cab
        .sort((a, b) => a.near - b.near)
        .map(({ node }, i) => (
          <g key={i}>{node}</g>
        ))}
      {block([-23, -15, 65], [45, 30, 4], colours)}
      {!away && mast}
    </>
  )
}

const shadow = (heading: number) =>
  [
    [-36, -20],
    [36, -20],
    [36, 20],
    [-36, 20],
  ]
    .map(([x, y]) => iso(...turn(x, y, heading)))
    .join(' ')

/** Headings FL-07 turns through, laid side by side like film; wh-turn steps along the strip. */
const frames = [...Array(11).keys()].map((i) => -90 + i * 9)
const FRAME = 300

function Film({ children }: { children: (heading: number) => ReactNode }) {
  return (
    <g className="wh-drive">
      <g clipPath="url(#wh-frame)">
        <g className="wh-turn">
          {frames.map((heading, i) => (
            <g key={heading} transform={`translate(${i * FRAME} 0)`}>
              {children(heading)}
            </g>
          ))}
        </g>
      </g>
    </g>
  )
}

const ZONE = { x: 277, y: 143, X: 402, Y: 260 }
const zonePoints = floor(ZONE.x, ZONE.y, ZONE.X, ZONE.Y)

const arc = [...Array(11).keys()].map((i) => {
  const a = (i / 10) * (Math.PI / 2)
  return iso(156 + 40 * Math.cos(a), 155 + 40 * Math.sin(a))
})
const route = `M${iso(196, 68)}L${arc.join('L')}L${iso(292, 195)}`

interface State {
  text: string
  when: string
}

const Swap = ({ states, ...place }: { states: State[]; x: number; y: number; className?: string }) => (
  <>
    {states.map(({ text, when }) => (
      <g key={when} className={when}>
        <text {...place}>{text}</text>
      </g>
    ))}
  </>
)

function Tag({ id, x, states, dot }: { id: string; x: number; states: State[]; dot: string }) {
  return (
    <g transform={`translate(${x} -136)`}>
      <path d={`M${-x} 22V66`} className="wh-stem" />
      <rect x="-54" y="-25" width="108" height="49" rx="11" className="wh-tag" />
      <circle cx="-39" cy="-10" r="4.5" className={`wh-dot ${dot}`} />
      <text x="-28" y="-4" className="wh-tag-id">
        {id}
      </text>
      <Swap states={states} x={-43} y={16} className="wh-tag-state" />
    </g>
  )
}

const events: State[] = [
  { text: 'Picking pallet', when: 'wh-swap wh-ev-pick' },
  { text: 'Pallet on route', when: 'wh-swap wh-ev-route' },
  { text: 'Entered loading zone', when: 'wh-swap wh-ev-zone' },
  { text: 'Pallet delivered', when: 'wh-swap wh-ev-done' },
  { text: 'Returning to rack', when: 'wh-swap wh-ev-back' },
]

export function WarehouseScene() {
  return (
    <svg viewBox="0 0 640 420" className="scn wh" role="img" aria-label="Forklift carrying a pallet from a rack to the loading zone, tracked live with status, speed and driver score">
      <clipPath id="wh-frame">
        <rect x="-140" y="-190" width="280" height="280" />
      </clipPath>

      <g transform="translate(250 114) scale(.84)">
        <Block at={[-6, -6, -10]} size={[422, 282, 10]} colours={['#FFFFFF', '#C3D3F0', '#AEC2E6']} />
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <polyline key={i} points={`${iso(i * 60, -6)} ${iso(i * 60, 276)}`} className="scn-grid" />
        ))}
        {[1, 2, 3, 4].map((i) => (
          <polyline key={i} points={`${iso(-6, i * 56)} ${iso(416, i * 56)}`} className="scn-grid" />
        ))}

        <polygon points={zonePoints} className="wh-zone" />
        <polygon points={zonePoints} className="wh-zone-hit" />
        {['', ' late'].map((late) => (
          <polygon key={late} points={zonePoints} className={`wh-ring${late}`} />
        ))}
        <text transform={`matrix(.866 .5 -.866 .5 ${iso(ZONE.x + 6, ZONE.Y - 15).replace(',', ' ')})`} className="wh-zone-name">
          Loading zone
        </text>

        <path d={route} className="wh-plan" />
        <path d={route} pathLength="100" className="wh-trail" />

        <g transform={`translate(${iso(0, 50)})`}>
          <Rack stock={['101', '110']} sideways />
        </g>
        <g transform={`translate(${iso(40, 0)})`}>
          <Rack stock={['11011', '10011', '11101']} />
        </g>

        <g className="wh-shuttle">
          <polygon points={shadow(90)} className="wh-shadow" />
          <Forklift colours={BLUE} heading={90} carriage="wh-shuttle-forks" load="" />
        </g>

        <g transform={`translate(${iso(364, 148)})`}>
          <Pallet at={[0, 0, 0]} />
          <Pallet at={[0, 0, 28]} />
        </g>

        {/* Forks slide under the racked pallet, so they are painted before it and the truck after it */}
        <Film>
          {(heading) => (
            <>
              <polygon points={shadow(heading)} className="wh-shadow" />
              {facesAway(heading) && (
                <g className="wh-forks">
                  <Blades heading={heading} />
                </g>
              )}
            </>
          )}
        </Film>
        <g className="wh-racked">
          <g transform={`translate(${iso(196, 68, 56)})`}>
            <Pallet at={[36, -17, 0]} heading={-90} />
          </g>
        </g>
        <Block at={[226, 30, 48]} size={[4, 4, 48]} colours={POST} />
        <Film>{(heading) => <Forklift colours={ORANGE} heading={heading} carriage="wh-forks" load="wh-load" />}</Film>
        <g className="wh-post">
          <Block at={[226, 30, 48]} size={[4, 4, 48]} colours={POST} />
        </g>

        <g className="wh-dropped">
          <g transform={`translate(${iso(292, 195)})`}>
            <Pallet at={[36, -17, 0]} />
            <g transform={`translate(${iso(49, 0, 62)})`}>
              <g className="wh-check">
                <circle r="16" />
                <path d="M-7 0l5 5.5 9-10" />
              </g>
            </g>
          </g>
        </g>

        <g className="wh-shuttle">
          <Tag
            id="FL-03"
            x={-40}
            dot="wh-dot-03"
            states={[
              { text: 'Moving', when: 'wh-03-moving' },
              { text: 'Idle', when: 'wh-03-idle' },
            ]}
          />
        </g>
        <g className="wh-drive">
          <Tag
            id="FL-07"
            x={-6}
            dot=""
            states={[
              { text: 'Picking', when: 'wh-07-pick' },
              { text: 'Moving', when: 'wh-07-moving' },
              { text: 'Unloading', when: 'wh-07-drop' },
            ]}
          />
        </g>
      </g>

      <g transform="translate(414 12)">
        <rect width="214" height="94" rx="14" className="wh-card" />
        <rect x="14" y="14" width="4" height="18" rx="2" className="wh-mark" />
        <rect x="14" y="14" width="4" height="18" rx="2" className="wh-mark-ok" />
        <Swap states={events} x={26} y={29} className="wh-event" />
        <path d="M14 43h186" className="wh-rule" />
        <text x="14" y="62" className="wh-label">
          Speed
        </text>
        <Swap
          x={14}
          y={82}
          className="wh-value"
          states={[
            { text: '0 km/h', when: 'wh-v0' },
            { text: '4 km/h', when: 'wh-v4' },
            { text: '8 km/h', when: 'wh-v8' },
          ]}
        />
        <text x="104" y="62" className="wh-label">
          Driver score
        </text>
        <Swap
          x={104}
          y={82}
          className="wh-value"
          states={[
            { text: '94', when: 'wh-score-before' },
            { text: '96', when: 'wh-score-after' },
          ]}
        />
        <rect x="134" y="73" width="66" height="6" rx="3" className="wh-track" />
        <rect x="134" y="73" width="63" height="6" rx="3" className="wh-score-bar" />
      </g>

      <g transform="translate(12 352)">
        <rect width="204" height="56" rx="14" className="wh-card" />
        <circle cx="30" cy="28" r="15" fill="var(--accent)" />
        <path d="M26 21.5v13l10-6.5z" fill="#fff" />
        <text x="60" y="24" className="wh-event">
          Route playback
        </text>
        <rect x="60" y="38" width="126" height="6" rx="3" className="wh-track" />
        <rect x="60" y="38" width="126" height="6" rx="3" className="wh-progress" />
        <circle cx="60" cy="41" r="7" className="wh-knob" />
      </g>
    </svg>
  )
}
