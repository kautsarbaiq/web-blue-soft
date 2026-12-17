import { Fragment, type CSSProperties, type ReactNode } from 'react'
import './ErpScene.css'

/** Isometric projection: x runs right-down, y runs left-down, z is up. */
const iso = (x: number, y: number, z = 0) => `${((x - y) * 0.866).toFixed(1)},${((x + y) * 0.5 - z).toFixed(1)}`
const poly = (...points: [x: number, y: number, z?: number][]) => points.map((p) => iso(...p)).join(' ')
const vars = (values: Record<`--${string}`, string | number>) => values as CSSProperties

/** Distance between cells, side of a module block and its height. */
const PITCH = 108
const SIZE = 90
const HEIGHT = 27
const ON_TOP = 'matrix(.866 .5 -.866 .5 0 0)'
const ON_LEFT_FACE = 'matrix(.866 .5 0 1 0 0)'

type Colours = [top: string, left: string, right: string]
const WHITE: Colours = ['#FFFFFF', '#D3E1FA', '#A9C3F0']
const BLUE: Colours = ['#1E6FFF', '#155BDB', '#0F49B5']
const SKY: Colours = ['#7CB2FF', '#4E90F5', '#2F74E0']
const WARM: Colours = ['#FFB84D', '#FFA62E', '#E08A1C']
const CARTON: Colours = ['#F7CB8B', '#DDA457', '#BF863C']

interface BoxProps {
  at?: [x: number, y: number, z: number]
  size: [w: number, d: number, h: number]
  colours: Colours
}

function Box({ at: [x, y, z] = [0, 0, 0], size: [w, d, h], colours: [top, left, right] }: BoxProps) {
  const [X, Y, Z] = [x + w, y + d, z + h]
  return (
    <>
      <polygon fill={left} points={poly([x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z])} />
      <polygon fill={right} points={poly([X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z])} />
      <polygon fill={top} points={poly([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z])} />
    </>
  )
}

/* ---- what stands on each module ---- */

function Shop() {
  return (
    <>
      <Box at={[-18, -24, 0]} size={[34, 48, 26]} colours={['#EAF1FE', '#C3D6F8', '#F4F8FF']} />
      <polygon fill="#0F49B5" points={poly([16, -17, 0], [16, -3, 0], [16, -3, 16], [16, -17, 16])} />
      <polygon fill="#7CB2FF" points={poly([16, 2, 5], [16, 19, 5], [16, 19, 15], [16, 2, 15])} />
      <polygon fill="#4E90F5" points={poly([-18, 26, 30], [16, 26, 30], [28, 26, 18], [16, 26, 22], [-18, 26, 22])} />
      <polygon fill="#1E6FFF" points={poly([-18, -26, 30], [16, -26, 30], [16, 26, 30], [-18, 26, 30])} />
      {[0, 1, 2, 3, 4].map((i) => (
        <polygon
          key={i}
          fill={i % 2 ? '#fff' : '#1E6FFF'}
          points={poly([16, -26 + i * 10.4, 30], [16, -15.6 + i * 10.4, 30], [28, -15.6 + i * 10.4, 18], [28, -26 + i * 10.4, 18])}
        />
      ))}
    </>
  )
}

function Cartons() {
  return (
    <>
      <Box at={[-27, -27, 0]} size={[24, 24, 20]} colours={CARTON} />
      <Box at={[3, -27, 0]} size={[24, 24, 20]} colours={CARTON} />
      <Box at={[-27, 3, 0]} size={[24, 24, 20]} colours={CARTON} />
      <Box at={[3, 3, 0]} size={[24, 24, 20]} colours={CARTON} />
      <g className="erp-carton">
        <Box at={[-12, -12, 20]} size={[24, 24, 20]} colours={CARTON} />
        <polygon fill="#fff" points={poly([12, -5, 26], [12, 6, 26], [12, 6, 34], [12, -5, 34])} />
      </g>
    </>
  )
}

function Coin({ z, className }: { z: number; className?: string }) {
  return (
    <g className={className}>
      <path d={`M-18 ${-z}v-6h36v6a18 10 0 0 1-36 0`} fill="#E08A1C" />
      <ellipse cy={-z - 6} rx="18" ry="10" fill="#FFB84D" />
      <ellipse cy={-z - 6} rx="11" ry="6" fill="none" stroke="#E08A1C" strokeWidth="2" />
    </g>
  )
}

function Coins() {
  return (
    <>
      <g transform="translate(-21 -6)">{[0, 7].map((z) => <Coin key={z} z={z} />)}</g>
      <g transform="translate(14 7)">
        {[0, 7, 14].map((z) => <Coin key={z} z={z} />)}
        <Coin z={21} className="erp-coin" />
      </g>
    </>
  )
}

function People() {
  const people: [x: number, y: number, body: string][] = [
    [-24, -6, '#4E90F5'],
    [24, -6, '#4E90F5'],
    [0, 9, '#1E6FFF'],
  ]
  return (
    <>
      {people.map(([x, y, body]) => (
        <g key={x} transform={`translate(${x} ${y + 6})`}>
          <ellipse cy="1" rx="15" ry="7.5" fill="rgba(11,31,68,.12)" />
          <g className="erp-person" style={vars({ '--i': x / 24 + 1 })}>
            <path d="M-13 0v-7a13 15 0 0 1 26 0v7a13 6.5 0 0 1-26 0" fill={body} />
            <circle cy="-27" r="9.5" fill="#FFD9A8" />
            <path d="M-9.5-27a9.5 9.5 0 0 1 19 0q-9-5-19 0" fill="#0B1F44" />
          </g>
        </g>
      ))}
    </>
  )
}

function Truck() {
  return (
    <>
      <Box at={[-34, -15, 0]} size={[66, 30, 6]} colours={['#2A3A68', '#1B2850', '#121C3C']} />
      <Box at={[-34, -15, 6]} size={[42, 30, 28]} colours={['#DCE8FB', '#A9C3F0', '#7FA3E6']} />
      <Box at={[12, -14, 6]} size={[20, 28, 20]} colours={SKY} />
      <polygon fill="#EAF6FF" points={poly([32, -11, 14], [32, 11, 14], [32, 11, 23], [32, -11, 23])} />
      <g transform={ON_LEFT_FACE} fill="#0B1F44" stroke="#fff" strokeWidth="2">
        <circle cx="-36" cy="16" r="7" />
        <circle cx="5" cy="16" r="7" />
      </g>
    </>
  )
}

const teeth = Array.from({ length: 32 }, (_, i) => {
  const radius = i % 4 < 2 ? 30 : 23
  const angle = ((i + (i % 2 ? -0.15 : 0.15)) / 32) * 2 * Math.PI
  return `${(Math.cos(angle) * radius).toFixed(1)},${(Math.sin(angle) * radius).toFixed(1)}`
}).join(' ')

function Gear() {
  return (
    <>
      {[0, 2, 4, 6, 8].map((z) => (
        <g key={z} transform={`translate(0 ${-z})`}>
          <g transform={ON_TOP}>
            <g className="erp-gear">
              <polygon points={teeth} fill={z === 8 ? '#fff' : '#C76F0C'} />
              {z === 8 && <circle r="11" fill="#E08A1C" />}
            </g>
          </g>
        </g>
      ))}
    </>
  )
}

/* ---- platform ---- */

interface Module {
  name: string
  cell: [x: number, y: number]
  art: ReactNode
  labelWidth?: number
  /** Seconds into the loop at which the order reaches this module. */
  hit?: number
}

// Painted back to front
const modules: Module[] = [
  { name: 'Inventory', cell: [-1, -1], art: <Cartons />, hit: 1.3, labelWidth: 92 },
  { name: 'Sales', cell: [-1, 0], art: <Shop />, hit: 0, labelWidth: 62 },
  { name: 'Finance', cell: [0, -1], art: <Coins />, hit: 2.6, labelWidth: 80 },
  { name: 'ERP', cell: [0, 0], art: null },
  { name: 'HR', cell: [0, 1], art: <People />, labelWidth: 46 },
  { name: 'Custom', cell: [1, 0], art: <Gear />, labelWidth: 80 },
  { name: 'Purchasing', cell: [1, 1], art: <Truck />, labelWidth: 106 },
]

/** Positions a module and gives its block and label the same motion. */
function Mover({ module: { name, cell, hit }, order, children }: { module: Module; order: number; children: ReactNode }) {
  return (
    <g transform={`translate(${iso(cell[0] * PITCH, cell[1] * PITCH)})`}>
      <g className="erp-drop" style={vars({ '--i': order })}>
        <g className={name === 'Custom' ? 'erp-slide' : 'erp-hop'} style={vars({ '--i': order })}>
          <g className={hit === undefined ? undefined : 'erp-press'} style={vars({ '--at': `${hit ?? 0}s` })}>
            {children}
          </g>
        </g>
      </g>
    </g>
  )
}

function ModuleBlock({ name, art, hit }: Module) {
  const half = SIZE / 2
  return (
    <>
      <Box at={[-half, -half, 0]} size={[SIZE, SIZE, HEIGHT]} colours={name === 'ERP' ? BLUE : name === 'Custom' ? WARM : WHITE} />
      {hit !== undefined && (
        <polygon
          className="erp-glow"
          points={poly([-half, -half, HEIGHT], [half, -half, HEIGHT], [half, half, HEIGHT], [-half, half, HEIGHT])}
        />
      )}
      {name === 'ERP' ? (
        <g transform={`translate(0 ${-HEIGHT}) ${ON_TOP}`}>
          <rect x="-37" y="-37" width="74" height="74" rx="10" className="erp-hub-edge" />
          <text y="12" textAnchor="middle" className="erp-hub-text">ERP</text>
        </g>
      ) : (
        <g transform={`translate(0 ${-HEIGHT - 5})`}>{art}</g>
      )}
    </>
  )
}

/** Sits on the front corner of the block, above every block so no neighbour covers it. */
function ModuleLabel({ name, labelWidth = 0 }: Module) {
  return (
    <g transform={`translate(0 ${SIZE / 2 - HEIGHT})`} className={name === 'Custom' ? 'erp-label warm' : 'erp-label'}>
      <rect x={-labelWidth / 2} y="-12.5" width={labelWidth} height="25" rx="12.5" />
      <text y="5.5" textAnchor="middle">{name}</text>
    </g>
  )
}

/** Hexagonal plate that carries the modules; offsets are in cells. */
function Platform() {
  const a = PITCH * 1.42
  const b = PITCH * 0.5
  const thick = 12
  return (
    <>
      <polygon
        fill="rgba(11,31,68,.1)"
        transform="translate(0 26)"
        points={poly([-a, -a], [b, -a], [a, -b], [a, a], [-b, a], [-a, b])}
      />
      <polygon fill="#8FB0EA" points={poly([a, a], [-b, a], [-b, a, -thick], [a, a, -thick])} />
      <polygon fill="#7196DC" points={poly([a, -b], [a, a], [a, a, -thick], [a, -b, -thick])} />
      <polygon fill="#C4D7F8" points={poly([-a, -a], [b, -a], [a, -b], [a, a], [-b, a], [-a, b])} />
      <g transform={`translate(${iso(PITCH, 0)}) ${ON_TOP}`}>
        <rect x="-43" y="-43" width="86" height="86" rx="6" className="erp-slot" />
      </g>
      <path transform={`translate(${iso(PITCH, 0)})`} d="M-14 0h28M0-10v20" className="erp-slot-plus" />
    </>
  )
}

/* ---- order story ---- */

const steps = [
  { text: 'New order', at: 0, x: 80, y: 101, width: 120, colour: '#1E6FFF', icon: 'M-5-6H5V6H-5ZM-2-2H2M-2 2H2' },
  { text: 'Stock −1', at: 1.3, x: 190, y: 33, width: 112, colour: '#C76F0C', icon: 'M-6-3 0-6 6-3V4L0 7-6 4ZM-6-3 0 0 6-3M0 0V7' },
  { text: 'Invoice sent', at: 2.6, x: 299, y: 101, width: 134, colour: '#12804F', icon: 'M-5 0-1 4 6-4' },
]

function StepTag({ text, at, x, y, width, colour, icon }: (typeof steps)[number]) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="erp-tag" style={vars({ '--at': `${at}s` })}>
        <path d="M-7 15h14l-7 9Z" fill="#fff" />
        <rect x={-width / 2} y="-17" width={width} height="34" rx="10" fill="#fff" />
        <circle cx={-width / 2 + 18} r="11" fill={colour} />
        <path d={icon} transform={`translate(${-width / 2 + 18} 0) scale(.85)`} fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
        <text x={-width / 2 + 35} y="5.5" className="erp-strong">{text}</text>
      </g>
    </g>
  )
}

const hops = [
  { path: 'M96 150Q120 50 190 78', at: 1.3 },
  { path: 'M190 78Q262 50 284 140', at: 2.6 },
  { path: 'M284 140Q320 70 388 92', at: 3.9 },
]

/* ---- side cards ---- */

const kpis = [
  { label: 'Orders', before: 24, after: 25 },
  { label: 'Stock', before: 86, after: 85 },
  { label: 'Invoices', before: 17, after: 18 },
]
const bars = [
  { height: 38, low: 0.6 },
  { height: 52, low: 0.5 },
  { height: 46, low: 0.75 },
  { height: 64, low: 0.5 },
  { height: 78, low: 0.45 },
]

function Dashboard() {
  return (
    <g transform="translate(386 16)">
      <rect x="4" y="7" width="242" height="236" rx="16" fill="#B4C6E6" />
      <rect width="242" height="236" rx="16" fill="#fff" />
      <text x="16" y="28" className="erp-heading">Live dashboard</text>
      <circle cx="220" cy="23" r="5" className="erp-live" />
      {kpis.map(({ label, before, after }, i) => (
        <g key={label} transform={`translate(${12 + i * 74} 42)`}>
          <rect width="70" height="56" rx="9" fill="#EDF3FD" />
          <rect width="70" height="56" rx="9" className={`erp-kpi-flash erp-k${i}`} />
          <text x="35" y="20" textAnchor="middle" className="erp-small">{label}</text>
          <text x="35" y="45" textAnchor="middle" className={`erp-value erp-before erp-k${i}`}>{before}</text>
          <text x="35" y="45" textAnchor="middle" className={`erp-value erp-after erp-k${i}`}>{after}</text>
        </g>
      ))}
      {[128, 170, 212].map((y) => <path key={y} d={`M14 ${y}H228`} stroke="#E1EAF8" strokeWidth="1.5" />)}
      {bars.map(({ height, low }, i) => (
        <rect
          key={i}
          x={20 + i * 35}
          y={212 - height}
          width="22"
          height={height}
          rx="3"
          className="erp-bar"
          style={vars({ '--low': low, '--i': i })}
        />
      ))}
      <rect x="195" y="122" width="22" height="90" rx="3" className="erp-bar-custom" />
      <path d="M31 164 66 148 101 154 136 134 171 118 206 110" pathLength="1" className="erp-line" />
      <circle cx="206" cy="110" r="5" className="erp-line-end" />
    </g>
  )
}

function Toggle({ className }: { className?: string }) {
  return (
    <g className={className}>
      <rect width="44" height="24" rx="12" className="erp-track" />
      <rect width="44" height="24" rx="12" className="erp-track-off" />
      <circle cx="32" cy="12" r="9" fill="#fff" className="erp-knob" />
    </g>
  )
}

function Configurator() {
  return (
    <g transform="translate(386 274)">
      <rect x="4" y="7" width="242" height="124" rx="16" fill="#B4C6E6" />
      <rect width="242" height="124" rx="16" fill="#fff" />
      <text x="16" y="28" className="erp-heading">Configure</text>
      <text x="16" y="62">Approval rules</text>
      <g transform="translate(182 45)"><Toggle /></g>
      <path d="M16 78H226" stroke="#E1EAF8" strokeWidth="1.5" />
      <text x="16" y="104" className="erp-strong">Custom module</text>
      <g transform="translate(182 87)">
        <Toggle className="erp-switch" />
        <g className="erp-cursor">
          <path d="M24 12v22l5.5-5 4 9 4.5-2-4-8.5 7.5-.5Z" fill="#0B1F44" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
        </g>
      </g>
    </g>
  )
}

export function ErpScene() {
  return (
    <svg
      viewBox="0 0 640 420"
      className="scn"
      role="img"
      aria-label="An order flows through the modules of an ERP platform while a custom module is added"
    >
      <g transform="translate(190 244)">
        {Array.from({ length: 15 }, (_, i) => (i - 7) * PITCH + PITCH / 2).map((n) => (
          <path key={n} d={`M${iso(n, -1200)}L${iso(n, 1200)}M${iso(-1200, n)}L${iso(1200, n)}`} className="erp-grid" />
        ))}
        <Platform />
        {modules.map((module, i) => (
          <Fragment key={module.name}>
            <Mover module={module} order={i}><ModuleBlock {...module} /></Mover>
            {module.name === 'ERP' && (
              <g transform={`translate(0 ${-HEIGHT}) ${ON_TOP}`}>
                <rect x="-45" y="-45" width="90" height="90" rx="8" className="erp-ripple" />
              </g>
            )}
          </Fragment>
        ))}
        {modules.map((module, i) => module.labelWidth && (
          <Mover key={module.name} module={module} order={i}><ModuleLabel {...module} /></Mover>
        ))}
      </g>
      {hops.map(({ path, at }) => (
        <g key={path} style={vars({ '--at': `${at}s` })}>
          <path d={path} pathLength="1" className="erp-trail" />
          <g className="erp-token" style={{ offsetPath: `path('${path}')` }}>
            <circle r="9" fill="#fff" />
            <circle r="6" fill="#1E6FFF" />
          </g>
        </g>
      ))}
      <path d="M300 226Q372 190 420 222" pathLength="1" className="erp-trail warm" />
      <g className="erp-token warm" style={{ offsetPath: "path('M300 226Q372 190 420 222')" }}>
        <circle r="9" fill="#fff" />
        <circle r="6" fill="#F08A1D" />
      </g>
      <g className="erp-order">
        <rect x="-17" y="-22" width="34" height="44" rx="5" fill="#fff" stroke="#1E6FFF" strokeWidth="2.5" />
        <path d="M-9-11H9M-9-2H9M-9 7H2" stroke="#1E6FFF" strokeWidth="3" strokeLinecap="round" />
      </g>
      {steps.map((step) => <StepTag key={step.text} {...step} />)}
      <Dashboard />
      <Configurator />
    </svg>
  )
}
