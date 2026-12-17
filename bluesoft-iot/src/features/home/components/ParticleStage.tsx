import { useEffect, useMemo, useRef } from 'react'
import { buildShapes } from '../data/particleShapes'
import { useCanvasLoop } from '../hooks/useCanvasLoop'

const MORPH_MS = 1500
const DEPTH_STEPS = 10
const palette = (rgb: string) =>
  Array.from({ length: DEPTH_STEPS }, (_, i) => `rgba(${rgb},${(0.22 + (0.78 * i) / (DEPTH_STEPS - 1)).toFixed(2)})`)
const COLOURS = [palette('72,176,255'), palette('255,159,67')]

const ease = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2)

/** A 3D particle cloud that reshapes itself into each of the shapes in `particleShapes`. */
export function ParticleStage({ shape }: { shape: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointer = useRef({ x: 0, y: 0, easedX: 0, easedY: 0 })

  const count = useMemo(() => (window.innerWidth < 700 ? 1900 : 4200), [])
  const shapes = useMemo(() => buildShapes(count), [count])
  const state = useRef<{ current: Float32Array; from: Float32Array; target: number; previous: number; progress: number } | null>(null)

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useCanvasLoop(canvasRef, ({ g, width, height, time, delta }) => {
    state.current ??= {
      current: shapes[shape].positions.slice(),
      from: shapes[shape].positions.slice(),
      target: shape,
      previous: shape,
      progress: 1,
    }
    const s = state.current
    if (s.target !== shape) {
      s.from.set(s.current)
      s.previous = s.target
      s.target = shape
      s.progress = 0
    }
    if (s.progress < 1) {
      s.progress = Math.min(1, s.progress + delta / MORPH_MS)
      const e = ease(s.progress)
      const target = shapes[s.target].positions
      for (let i = 0; i < target.length; i++) s.current[i] = s.from[i] + (target[i] - s.from[i]) * e
    }
    const accents = shapes[s.progress > 0.5 ? s.target : s.previous].accents

    const p = pointer.current
    p.easedX += (p.x - p.easedX) * 0.05
    p.easedY += (p.y - p.easedY) * 0.05
    const yaw = Math.sin(time * 0.00045) * 0.5 - 0.25 + p.easedX * 0.4
    const pitch = -0.22 + p.easedY * 0.25
    const cosY = Math.cos(yaw)
    const sinY = Math.sin(yaw)
    const cosX = Math.cos(pitch)
    const sinX = Math.sin(pitch)

    const scale = Math.min(width * 0.38, height * 0.45)
    const cx = width / 2
    const cy = height / 2

    g.clearRect(0, 0, width, height)
    g.globalCompositeOperation = 'lighter'
    const glow = g.createRadialGradient(cx, cy, 0, cx, cy, scale * 1.3)
    glow.addColorStop(0, 'rgba(46,125,255,.22)')
    glow.addColorStop(1, 'rgba(46,125,255,0)')
    g.fillStyle = glow
    g.fillRect(0, 0, width, height)

    const size = width < 500 ? 1.8 : 2.4
    const pos = s.current
    for (let i = 0; i < count; i++) {
      const x = pos[i * 3]
      const y = pos[i * 3 + 1]
      const z = pos[i * 3 + 2]
      const x1 = x * cosY + z * sinY
      const z1 = -x * sinY + z * cosY
      const y2 = y * cosX - z1 * sinX
      const z2 = y * sinX + z1 * cosX
      const depth = 2.6 / (2.6 + z2)
      const step = Math.max(0, Math.min(DEPTH_STEPS - 1, Math.round((1 - (z2 + 1) / 2) * (DEPTH_STEPS - 1))))
      g.fillStyle = COLOURS[accents[i]][step]
      const r = size * depth
      g.fillRect(cx + x1 * scale * depth - r / 2, cy - y2 * scale * depth - r / 2, r, r)
    }
    g.globalCompositeOperation = 'source-over'
  })

  return <canvas ref={canvasRef} className="particle-stage" aria-hidden="true" />
}
