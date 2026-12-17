import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../hooks/useCanvasLoop'

const CODE = `import { vision, robot } from "@bluesoft/core";

async function sortLine(camera: Camera) {
  const item = await vision.detect(camera);
  if (item.defect) {
    await robot.reject(item);
  }
  return dashboard.update(item);
}`

const STEPS = ['Commit', 'Build', 'Test', 'Deploy']
const TOKEN = /("[^"]*")|\b(import|from|async|function|const|await|return|if)\b|\b(Camera)\b|\b([a-zA-Z_]\w*)(?=\()/g

function highlight(source: string) {
  const parts: Array<{ text: string; kind?: string }> = []
  let last = 0
  for (const match of source.matchAll(TOKEN)) {
    parts.push({ text: source.slice(last, match.index) })
    parts.push({ text: match[0], kind: match[1] ? 'str' : match[2] ? 'key' : match[3] ? 'type' : 'fn' })
    last = match.index + match[0].length
  }
  parts.push({ text: source.slice(last) })
  return parts
}

/** Types a short program, then runs it through the delivery pipeline, and repeats. */
export function CodeStudio() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [still] = useState(prefersReducedMotion)
  const [typed, setTyped] = useState(still ? CODE.length : 0)
  const [step, setStep] = useState(still ? STEPS.length : 0)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 })
    if (rootRef.current) observer.observe(rootRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || still) return
    if (typed < CODE.length) {
      const timer = setTimeout(() => setTyped(typed + 1), CODE[typed] === '\n' ? 170 : 26)
      return () => clearTimeout(timer)
    }
    if (step < STEPS.length) {
      const timer = setTimeout(() => setStep(step + 1), 850)
      return () => clearTimeout(timer)
    }
    const timer = setTimeout(() => {
      setTyped(0)
      setStep(0)
    }, 5000)
    return () => clearTimeout(timer)
  }, [visible, still, typed, step])

  const typing = typed < CODE.length

  return (
    <div className="studio" ref={rootRef} aria-hidden="true">
      <div className="editor">
        <div className="file">sort-line.ts</div>
        <pre>
          <code>
            {highlight(CODE.slice(0, typed)).map((part, i) => (
              <span key={i} className={part.kind}>
                {part.text}
              </span>
            ))}
            {!still && <i className="caret" />}
          </code>
        </pre>
      </div>
      <ol className="pipeline">
        {STEPS.map((name, i) => (
          <li key={name} className={i < step ? 'done' : !typing && i === step ? 'now' : undefined}>
            <i />
            {name}
          </li>
        ))}
      </ol>
    </div>
  )
}
