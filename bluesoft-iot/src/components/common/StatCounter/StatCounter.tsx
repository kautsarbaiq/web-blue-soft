import { useEffect, useRef, useState } from 'react'

interface StatCounterProps {
  to: number
  suffix?: string
}

export function StatCounter({ to, suffix = '' }: StatCounterProps) {
  const [value, setValue] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry.isIntersecting || started.current) return
        started.current = true
        observer.unobserve(el)

        const start = performance.now()
        const duration = 1600

        function tick(now: number) {
          const progress = Math.min(Math.max((now - start) / duration, 0), 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setValue(Math.floor(to * eased))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.5 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [to])

  return (
    <b ref={ref}>
      {value}
      {suffix}
    </b>
  )
}
