import { useMemo, useRef } from 'react'
import { useCanvasLoop } from '../hooks/useCanvasLoop'

const NODE_COUNT = 110
const PULSE_MS = 3400

type Rgb = readonly [number, number, number]
const FAR: Rgb = [196, 212, 240]
const NEAR: Rgb = [92, 126, 188]
const HOT: Rgb = [30, 111, 255]

const blend = (a: Rgb, b: Rgb, p: number): Rgb => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * p) as unknown as Rgb

function createGraph() {
  const nodes = Array.from({ length: NODE_COUNT }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / NODE_COUNT
    const r = Math.sqrt(1 - y * y)
    const a = i * 2.39996
    return [r * Math.cos(a), y, r * Math.sin(a)] as const
  })
  const distance = (a: number, b: number) =>
    Math.hypot(nodes[a][0] - nodes[b][0], nodes[a][1] - nodes[b][1], nodes[a][2] - nodes[b][2])
  const edges: Array<[number, number]> = []
  for (let a = 0; a < NODE_COUNT; a++) {
    const nearest = nodes
      .map((_, b) => b)
      .filter((b) => b !== a)
      .sort((p, q) => distance(a, p) - distance(a, q))
      .slice(0, 4)
    for (const b of nearest) if (a < b || !edges.some(([p, q]) => p === b && q === a)) edges.push([a, b])
  }
  return { nodes, edges, distance }
}

/** Nodes on a sphere; a signal starts at one node and lights up the network as it spreads. */
export function NeuralSphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const graph = useMemo(() => createGraph(), [])

  useCanvasLoop(canvasRef, ({ g, width, height, time }) => {
    const { nodes, edges, distance } = graph
    const radius = Math.min(width, height) * 0.4
    const cx = width / 2
    const cy = height / 2
    const turn = time * 0.00022
    const cos = Math.cos(turn)
    const sin = Math.sin(turn)
    const tilt = 0.32
    const cosT = Math.cos(tilt)
    const sinT = Math.sin(tilt)

    const pulse = Math.floor(time / PULSE_MS)
    const front = ((time % PULSE_MS) / PULSE_MS) * 3
    const origin = (pulse * 37 + 12) % NODE_COUNT

    const points = nodes.map(([x, y, z], i) => {
      const x1 = x * cos + z * sin
      const z1 = -x * sin + z * cos
      const y2 = y * cosT - z1 * sinT
      const z2 = y * sinT + z1 * cosT
      const behind = front - distance(origin, i)
      const heat = behind < 0 ? Math.exp(behind * 9) : Math.exp(-behind * 1.5)
      const fade = Math.min(1, (3 - front) * 1.6)
      const scale = 2.8 / (2.8 + z2)
      return { x: cx + x1 * radius * scale, y: cy - y2 * radius * scale, z: z2, heat: heat * fade, scale }
    })

    g.clearRect(0, 0, width, height)
    const glow = g.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.45)
    glow.addColorStop(0, 'rgba(30,111,255,.16)')
    glow.addColorStop(1, 'rgba(30,111,255,0)')
    g.fillStyle = glow
    g.fillRect(0, 0, width, height)

    g.lineWidth = 1
    for (const [a, b] of edges) {
      const p = points[a]
      const q = points[b]
      const heat = (p.heat + q.heat) / 2
      const front = 1 - (p.z + q.z + 2) / 4
      g.strokeStyle = `rgba(30,${100 + 11 * heat},${200 + 55 * heat},${(0.1 + front * 0.22 + heat * 0.6).toFixed(3)})`
      g.beginPath()
      g.moveTo(p.x, p.y)
      g.lineTo(q.x, q.y)
      g.stroke()
    }

    for (const p of points.slice().sort((a, b) => b.z - a.z)) {
      const r = (radius / 34) * p.scale
      const near = 1 - (p.z + 1) / 2
      if (p.heat > 0.25) {
        g.fillStyle = `rgba(30,111,255,${(p.heat * 0.2).toFixed(3)})`
        g.beginPath()
        g.arc(p.x, p.y, r * 2.6, 0, 7)
        g.fill()
      }
      g.fillStyle = `rgb(${blend(blend(FAR, NEAR, near), HOT, Math.min(1, p.heat * 1.3)).join()})`
      g.beginPath()
      g.arc(p.x, p.y, r, 0, 7)
      g.fill()
    }
  }, 1300)

  return <canvas ref={canvasRef} className="fill-canvas" aria-hidden="true" />
}
