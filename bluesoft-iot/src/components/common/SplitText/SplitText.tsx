import { useEffect, useRef, useState, type CSSProperties } from 'react'

interface SplitTextProps {
  text: string
  /** Letters to wait before the first one appears, to chain several lines. */
  offset?: number
}

/** Reveals text letter by letter when it scrolls into view. Screen readers get the plain text. */
export function SplitText({ text, offset = 0 }: SplitTextProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setShown(true)
        observer.disconnect()
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const words = text.split(' ')
  const starts = words.map((_, i) => offset + words.slice(0, i).join('').length)

  return (
    <span ref={ref} className={`split-text${shown ? ' in' : ''}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={`${word}-${w}`}>
            {w > 0 && ' '}
            <span className="split-word">
              {Array.from(word).map((char, c) => (
                <span key={c} className="split-char" style={{ '--i': starts[w] + c } as CSSProperties}>
                  {char}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </span>
  )
}
