import { useEffect, useRef, type RefObject } from 'react'

export interface CanvasFrame {
  g: CanvasRenderingContext2D
  width: number
  height: number
  /** Milliseconds of visible running time. */
  time: number
  /** Milliseconds since the previous frame, capped so a paused tab never jumps. */
  delta: number
}

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Runs `draw` on every frame while the canvas is on screen. Handles device pixel ratio and
 * resizing. With reduced motion it paints one still frame, at `stillTime`, instead of looping.
 */
export function useCanvasLoop(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  draw: (frame: CanvasFrame) => void,
  stillTime = 1200,
) {
  const drawRef = useRef(draw)
  useEffect(() => {
    drawRef.current = draw
  })

  useEffect(() => {
    const canvas = canvasRef.current
    const g = canvas?.getContext('2d')
    if (!canvas || !g) return

    const still = prefersReducedMotion()
    let raf = 0
    let last = 0
    let time = 0
    let visible = false

    const paint = (delta: number) => {
      const { clientWidth: width, clientHeight: height } = canvas
      if (width && height) drawRef.current({ g, width, height, time: still ? stillTime : time, delta })
    }

    const tick = (now: number) => {
      const delta = last ? Math.min(50, now - last) : 16
      last = now
      time += delta
      paint(delta)
      raf = requestAnimationFrame(tick)
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(canvas.clientWidth * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      paint(0)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    const visibility = new IntersectionObserver(([entry]) => {
      if (still || entry.isIntersecting === visible) return
      visible = entry.isIntersecting
      cancelAnimationFrame(raf)
      last = 0
      if (visible) raf = requestAnimationFrame(tick)
    })
    visibility.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      visibility.disconnect()
    }
  }, [canvasRef, stillTime])
}
