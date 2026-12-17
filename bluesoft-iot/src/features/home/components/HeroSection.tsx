import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { SplitText } from '@/components/common/SplitText'
import { useTypewriter } from '@/hooks/useTypewriter'
import { shapeLabels } from '../data/particleShapes'
import { prefersReducedMotion } from '../hooks/useCanvasLoop'
import { ParticleStage } from './ParticleStage'

const HOLD_MS = 5200
const words = ['Intelligent', 'Connected', 'Automated', 'Scalable'] as const

export function HeroSection() {
  const [shape, setShape] = useState(0)
  const typed = useTypewriter(words)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const timer = setTimeout(() => setShape((shape + 1) % shapeLabels.length), HOLD_MS)
    return () => clearTimeout(timer)
  }, [shape])

  return (
    <section className="home-hero">
      <div className="wrap">
        <div className="copy">
          <h1>
            <span className="sr-only">Intelligent software and AI solutions</span>
            <span className="typed" aria-hidden="true">
              <em>{typed}</em>
              <i className="type-caret" />
            </span>
            <span className="rest" aria-hidden="true">
              <SplitText text="Software &" offset={4} />
              <SplitText text="AI Solutions" offset={14} />
            </span>
          </h1>
          <p>
            BlueSoft IoT develops custom software, AI and connected systems, from the robot on your factory floor to the
            app in your hand.
          </p>
          <div className="actions">
            <Link to="/contact" className="btn btn-a">
              Start a project
            </Link>
            <a href="#projects" className="btn btn-o">
              See our projects
            </a>
          </div>
        </div>
        <div className="stage">
          <ParticleStage shape={shape} />
          <div className="shape-tabs" role="group" aria-label="What we work on">
            {shapeLabels.map((label, i) => (
              <button key={label} type="button" className={i === shape ? 'on' : undefined} aria-pressed={i === shape} onClick={() => setShape(i)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
