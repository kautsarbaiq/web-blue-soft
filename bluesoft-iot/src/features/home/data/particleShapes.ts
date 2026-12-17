type Point = [number, number, number]
type Sampler = () => Point
/** [relative share of particles, sampler, highlight in the accent colour] */
type Part = [weight: number, sampler: Sampler, accent?: boolean]

export interface ParticleShape {
  positions: Float32Array
  accents: Uint8Array
}

const TAU = Math.PI * 2
const rand = Math.random

const cross = (a: Point, b: Point): Point => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const normalise = (v: Point): Point => {
  const length = Math.hypot(...v) || 1
  return [v[0] / length, v[1] / length, v[2] / length]
}

function cylinder(a: Point, b: Point, radius: number): Sampler {
  const d: Point = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]
  const n = normalise(d)
  const u = normalise(cross(n, Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]))
  const v = cross(n, u)
  return () => {
    const t = rand()
    const angle = rand() * TAU
    const at = (k: 0 | 1 | 2) => a[k] + d[k] * t + (u[k] * Math.cos(angle) + v[k] * Math.sin(angle)) * radius
    return [at(0), at(1), at(2)]
  }
}

const sphere = (c: Point, radius: number): Sampler => () => {
  const angle = rand() * TAU
  const z = rand() * 2 - 1
  const s = Math.sqrt(1 - z * z)
  return [c[0] + radius * s * Math.cos(angle), c[1] + radius * z, c[2] + radius * s * Math.sin(angle)]
}

const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): Sampler => () => {
  const p: Point = [x0 + rand() * (x1 - x0), y0 + rand() * (y1 - y0), z0 + rand() * (z1 - z0)]
  const face = Math.floor(rand() * 6)
  if (face < 2) p[0] = face ? x1 : x0
  else if (face < 4) p[1] = face === 2 ? y1 : y0
  else p[2] = face === 4 ? z1 : z0
  return p
}

/** The twelve edges of a box: reads as a crisp outline rather than a cloud. */
const boxEdges = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): Sampler => () => {
  const pick = (a: number, b: number) => (rand() < 0.5 ? a : b)
  const axis = Math.floor(rand() * 3)
  return [
    axis === 0 ? x0 + rand() * (x1 - x0) : pick(x0, x1),
    axis === 1 ? y0 + rand() * (y1 - y0) : pick(y0, y1),
    axis === 2 ? z0 + rand() * (z1 - z0) : pick(z0, z1),
  ]
}

const line = (a: Point, b: Point, jitter = 0): Sampler => () => {
  const t = rand()
  const at = (k: 0 | 1 | 2) => a[k] + (b[k] - a[k]) * t + (rand() - 0.5) * jitter
  return [at(0), at(1), at(2)]
}

const ring = (radius: number, depth: number): Sampler => () => {
  const t = rand() * TAU
  return [radius * Math.cos(t), radius * Math.sin(t), (rand() - 0.5) * depth]
}

const gearRadius = (t: number) => 0.78 + 0.12 * Math.tanh(5 * Math.sin(14 * t))
const gearFace = () => (rand() < 0.5 ? -0.16 : 0.16)

function build(parts: Part[], count: number): ParticleShape {
  const total = parts.reduce((sum, [weight]) => sum + weight, 0)
  const positions = new Float32Array(count * 3)
  const accents = new Uint8Array(count)
  let i = 0
  parts.forEach(([weight, sampler, accent], k) => {
    const share = k === parts.length - 1 ? count - i : Math.round((count * weight) / total)
    for (let j = 0; j < share && i < count; j++, i++) {
      positions.set(sampler(), i * 3)
      accents[i] = accent ? 1 : 0
    }
  })
  return { positions, accents }
}

const robotArm: Part[] = [
  [10, cylinder([-0.45, -0.85, 0], [-0.45, -0.7, 0], 0.42)],
  [7, cylinder([-0.45, -0.7, 0], [-0.45, -0.35, 0], 0.2)],
  [6, sphere([-0.45, -0.3, 0], 0.2), true],
  [14, cylinder([-0.45, -0.3, 0], [-0.1, 0.55, 0], 0.115)],
  [5, sphere([-0.1, 0.55, 0], 0.165), true],
  [12, cylinder([-0.1, 0.55, 0], [0.62, 0.42, 0], 0.09)],
  [4, sphere([0.62, 0.42, 0], 0.11), true],
  [3, cylinder([0.62, 0.42, 0], [0.62, 0.2, 0], 0.05)],
  [2, box(0.48, 0.76, 0.17, 0.21, -0.05, 0.05)],
  [2, box(0.48, 0.52, -0.08, 0.18, -0.05, 0.05)],
  [2, box(0.72, 0.76, -0.08, 0.18, -0.05, 0.05)],
  [7, boxEdges(0.5, 0.74, -0.3, -0.06, -0.12, 0.12), true],
  [8, boxEdges(0.15, 1.1, -0.85, -0.7, -0.25, 0.25)],
]

const gear: Part[] = [
  [34, () => { const t = rand() * TAU; return [gearRadius(t) * Math.cos(t), gearRadius(t) * Math.sin(t), gearFace()] }],
  [12, () => { const t = rand() * TAU; const r = [0.3, 0.5, 0.68][Math.floor(rand() * 3)]; return [r * Math.cos(t), r * Math.sin(t), gearFace()] }],
  [12, () => { const t = (Math.floor(rand() * 6) * Math.PI) / 3 + (rand() - 0.5) * 0.06; const r = 0.28 + rand() * 0.46; return [r * Math.cos(t), r * Math.sin(t), gearFace()] }],
  [12, () => { const t = rand() * TAU; return [gearRadius(t) * Math.cos(t), gearRadius(t) * Math.sin(t), (rand() - 0.5) * 0.32] }],
  [8, ring(0.28, 0.32), true],
  [6, ring(0.12, 0.5), true],
]

const factory: Part[] = [
  [8, boxEdges(-1.05, 1.05, -0.74, -0.7, -0.6, 0.6)],
  [16, boxEdges(-0.95, 0.15, -0.7, -0.1, -0.4, 0.4)],
  [6, box(-0.95, 0.15, -0.7, -0.1, -0.4, 0.4)],
  [5, line([-0.95, -0.1, 0.4], [-0.58, 0.2, 0.4])],
  [5, line([-0.58, 0.2, 0.4], [-0.58, -0.1, 0.4])],
  [5, line([-0.58, -0.1, 0.4], [-0.21, 0.2, 0.4])],
  [5, line([-0.21, 0.2, 0.4], [-0.21, -0.1, 0.4])],
  [5, line([-0.21, -0.1, 0.4], [0.15, 0.2, 0.4])],
  [5, line([0.15, 0.2, 0.4], [0.15, -0.1, 0.4])],
  [8, cylinder([0.45, -0.7, 0], [0.45, 0.5, 0], 0.1)],
  [7, cylinder([0.8, -0.7, 0.1], [0.8, 0.25, 0.1], 0.09)],
  [3, cylinder([0.45, 0.4, 0], [0.45, 0.5, 0], 0.12), true],
  [3, cylinder([0.8, 0.15, 0.1], [0.8, 0.25, 0.1], 0.11), true],
  [4, sphere([0.52, 0.72, 0], 0.12)],
  [4, sphere([0.68, 0.92, 0], 0.17)],
  [8, () => { const c = Math.floor(rand() * 3); const x = -0.8 + c * 0.35; return [x + rand() * 0.2, -0.5 + rand() * 0.18, 0.41] }, true],
]

const chip: Part[] = [
  [16, boxEdges(-0.55, 0.55, -0.55, 0.55, -0.06, 0.06)],
  [14, box(-0.55, 0.55, -0.55, 0.55, -0.06, 0.06)],
  [10, boxEdges(-0.27, 0.27, -0.27, 0.27, 0.06, 0.14), true],
  [8, box(-0.27, 0.27, -0.27, 0.27, 0.06, 0.14), true],
  [30, () => {
    const side = Math.floor(rand() * 4)
    const t = ((Math.floor(rand() * 8) + 0.5) / 8) * 0.9 - 0.45
    const o = 0.55 + rand() * 0.35
    const p = ([[o, t], [-o, t], [t, o], [t, -o]] as const)[side]
    return [p[0], p[1], (rand() - 0.5) * 0.03]
  }],
  [10, () => {
    const t = ((Math.floor(rand() * 4) + 0.5) / 4) * 0.5 - 0.25
    const o = 0.27 + rand() * 0.28
    const p = ([[o, t], [-o, t], [t, o], [t, -o]] as const)[Math.floor(rand() * 4)]
    return [p[0], p[1], 0.07]
  }],
]

const network: Part[] = (() => {
  const nodes: Point[] = Array.from({ length: 11 }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / 11
    const r = Math.sqrt(1 - y * y)
    const a = i * 2.399
    return [0.9 * r * Math.cos(a), 0.9 * y, 0.9 * r * Math.sin(a)]
  })
  return [
    [14, sphere([0, 0, 0], 0.22), true],
    ...nodes.map((n): Part => [3, line([0, 0, 0], n, 0.012)]),
    ...nodes.map((n, i): Part => [2, line(n, nodes[(i + 3) % nodes.length], 0.012)]),
    ...nodes.map((n): Part => [3, sphere(n, 0.085)]),
  ]
})()

export const shapeLabels = ['Robotics', 'Automation', 'Smart factory', 'Edge AI', 'IoT network'] as const

export const buildShapes = (count: number): ParticleShape[] =>
  [robotArm, gear, factory, chip, network].map((parts) => build(parts, count))
