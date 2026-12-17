import { useRef } from 'react'
import { useCanvasLoop } from '../hooks/useCanvasLoop'

const CYCLE_MS = 4800
const VIEW = { width: 420, height: 250 }
const BASE = { x: 210, y: 196 }
const BELT_Y = 176
const CRATE = 26
const PICK_X = 96
const PLACE_X = 324
const ARM = [92, 88] as const

const smooth = (p: number) => p * p * (3 - 2 * p)
const between = (t: number, a: number, b: number) => smooth(Math.max(0, Math.min(1, (t - a) / (b - a))))
const mix = (a: number, b: number, p: number) => a + (b - a) * p

/** A two-joint robot arm sorting crates from the infeed belt to the outfeed belt. */
export function PickAndPlace() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useCanvasLoop(canvasRef, ({ g, width, height, time }) => {
    const scale = Math.min(width / VIEW.width, height / VIEW.height)
    g.clearRect(0, 0, width, height)
    g.save()
    g.translate((width - VIEW.width * scale) / 2, height - VIEW.height * scale)
    g.scale(scale, scale)

    const t = (time % CYCLE_MS) / CYCLE_MS
    const gripY = BELT_Y - CRATE
    const hoverY = 74

    // Gripper path: lower, lift, swing over, lower, lift, swing back.
    const swing = between(t, 0.26, 0.48) - between(t, 0.7, 0.94)
    const lowered = between(t, 0.06, 0.16) - between(t, 0.18, 0.28) + between(t, 0.46, 0.56) - between(t, 0.58, 0.68)
    const hand = {
      x: mix(PICK_X, PLACE_X, swing),
      y: mix(hoverY - Math.sin(swing * Math.PI) * 26, gripY, lowered),
    }
    const holding = t > 0.16 && t < 0.57

    // Belts
    for (const [x0, x1] of [[-40, 150], [270, 460]]) {
      g.fillStyle = '#DCE7FA'
      g.fillRect(x0, BELT_Y, x1 - x0, 12)
      g.strokeStyle = '#1E6FFF'
      g.lineWidth = 1.5
      g.beginPath()
      g.moveTo(x0, BELT_Y)
      g.lineTo(x1, BELT_Y)
      g.stroke()
      g.strokeStyle = '#A9C0E8'
      g.lineWidth = 1
      const moving = t > 0.66 || t < 0.06 ? (time * 0.05) % 16 : 0
      for (let x = x0 + moving; x < x1; x += 16) {
        g.beginPath()
        g.moveTo(x, BELT_Y + 4)
        g.lineTo(x + 6, BELT_Y + 8)
        g.stroke()
      }
    }

    const crate = (x: number, y: number, tracked: boolean) => {
      g.fillStyle = '#FF9F43'
      g.fillRect(x - CRATE / 2, y, CRATE, CRATE)
      g.fillStyle = 'rgba(80,40,0,.35)'
      g.fillRect(x - 3, y, 6, CRATE)
      if (!tracked) return
      g.strokeStyle = '#1E6FFF'
      g.lineWidth = 1.6
      const m = CRATE / 2 + 6
      const yc = y + CRATE / 2
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        g.beginPath()
        g.moveTo(x + sx * m, yc + sy * (m - 7))
        g.lineTo(x + sx * m, yc + sy * m)
        g.lineTo(x + sx * (m - 7), yc + sy * m)
        g.stroke()
      }
    }

    // Belts advance while the arm swings home.
    const advance = between(t, 0.68, 0.98)
    if (t <= 0.16) crate(PICK_X, gripY, true)
    else crate(mix(PICK_X - 130, PICK_X, advance), gripY, advance > 0.55)
    if (holding) crate(hand.x, hand.y, true)
    else if (t >= 0.57) crate(mix(PLACE_X, PLACE_X + 130, advance), gripY, false)

    // Solve the arm in its own vertical plane, then turn that plane about the base:
    // `facing` runs from -1 (infeed) to 1 (outfeed), so the swing foreshortens like a real robot.
    const shoulder = { x: BASE.x, y: BASE.y - 34 }
    const wrist = { x: hand.x, y: hand.y - 18 }
    const facing = (hand.x - BASE.x) / (PLACE_X - BASE.x)
    const outward = PLACE_X - BASE.x
    const rise = wrist.y - shoulder.y
    const reach = Math.min(ARM[0] + ARM[1] - 1, Math.hypot(outward, rise))
    const bend = Math.acos((ARM[0] ** 2 + reach ** 2 - ARM[1] ** 2) / (2 * ARM[0] * reach))
    const lift = Math.atan2(rise, outward) - bend
    const elbow = { x: shoulder.x + Math.cos(lift) * ARM[0] * facing, y: shoulder.y + Math.sin(lift) * ARM[0] }

    g.fillStyle = '#0B1F44'
    g.beginPath()
    g.roundRect(BASE.x - 30, BASE.y + 6, 60, 22, 4)
    g.roundRect(BASE.x - 17, BASE.y - 34, 34, 44, 6)
    g.fill()

    g.lineCap = 'round'
    const limb = (a: { x: number; y: number }, b: { x: number; y: number }, w: number) => {
      g.strokeStyle = '#1E6FFF'
      g.lineWidth = w
      g.beginPath()
      g.moveTo(a.x, a.y)
      g.lineTo(b.x, b.y)
      g.stroke()
      g.strokeStyle = 'rgba(255,255,255,.35)'
      g.lineWidth = 2
      g.stroke()
    }
    limb(shoulder, elbow, 17)
    limb(elbow, wrist, 13)

    g.strokeStyle = '#0B1F44'
    g.lineWidth = 3
    const open = holding ? CRATE / 2 + 2 : CRATE / 2 + 6
    g.beginPath()
    g.moveTo(wrist.x, wrist.y)
    g.lineTo(wrist.x, hand.y - 7)
    g.moveTo(hand.x - open, hand.y + 10)
    g.lineTo(hand.x - open, hand.y - 7)
    g.lineTo(hand.x + open, hand.y - 7)
    g.lineTo(hand.x + open, hand.y + 10)
    g.stroke()

    for (const [joint, r] of [[shoulder, 9], [elbow, 7.5], [wrist, 5.5]] as const) {
      g.fillStyle = '#0B1F44'
      g.beginPath()
      g.arc(joint.x, joint.y, r + 2.5, 0, 7)
      g.fill()
      g.fillStyle = '#9CC8FF'
      g.beginPath()
      g.arc(joint.x, joint.y, r - 1, 0, 7)
      g.fill()
    }
    g.restore()
  }, 1700)

  return <canvas ref={canvasRef} className="fill-canvas" aria-hidden="true" />
}
