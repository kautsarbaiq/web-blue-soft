import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { SplitText } from '@/components/common/SplitText'
import { useInView } from '@/hooks/useInView'
import { projects } from '../data/projects'
import { prefersReducedMotion } from '../hooks/useCanvasLoop'
import { Scene } from './scenes'

/** How long each project stays up; `.tour` in home.css fills over the same time. */
const SLIDE_MS = 4000
/** Scene loops last about 10s, so they run faster while each slide is only up briefly. */
const TOUR_SCENE_SPEED = 2

export function ProjectsSection() {
  const [active, setActive] = useState(0)
  /** Plays through the projects until the visitor picks one. */
  const [touring, setTouring] = useState(true)
  const [held, setHeld] = useState(false)
  const showcase = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const screen = useRef<HTMLDivElement>(null)
  const inView = useInView(showcase, 0.15)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const project = projects[active]

  useEffect(() => {
    if (!touring || held || !inView || prefersReducedMotion()) return
    const timer = setTimeout(() => setActive((active + 1) % projects.length), SLIDE_MS)
    return () => clearTimeout(timer)
  }, [active, touring, held, inView])

  // On small screens the tabs scroll sideways, so keep the active one visible.
  useEffect(() => {
    const tab = tabs.current[active]
    const box = list.current
    if (tab && box) box.scrollTo({ left: tab.offsetLeft - (box.clientWidth - tab.clientWidth) / 2, behavior: 'smooth' })
  }, [active])

  useEffect(() => {
    const animations = screen.current?.getAnimations?.({ subtree: true }) ?? []
    for (const animation of animations) animation.playbackRate = touring ? TOUR_SCENE_SPEED : 1
  }, [active, touring])

  function select(index: number) {
    setTouring(false)
    setActive(index)
  }

  function handleKeyDown(e: KeyboardEvent) {
    const last = projects.length - 1
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key]
    if (next === undefined) return
    e.preventDefault()
    select(next)
    tabs.current[next]?.focus()
  }

  return (
    <section className="sec alt home-projects" id="projects">
      <div className="wrap">
        <div className="head">
          <h2 className="title"><SplitText text="Projects we have built" /></h2>
          <p className="lead">Six solutions for factories, fleets, communities and back offices. Pick one to see what it does.</p>
        </div>
        <div
          className={`showcase${inView ? '' : ' paused'}${held ? ' held' : ''}`}
          ref={showcase}
          style={{ '--tone': project.tone } as CSSProperties}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={(e) => e.target.matches(':focus-visible') && setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          <div className="list" ref={list} role="tablist" aria-label="Projects" aria-orientation="vertical" onKeyDown={handleKeyDown}>
            {projects.map((item, i) => (
              <button
                key={item.id}
                ref={(el) => {
                  tabs.current[i] = el
                }}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={i === active}
                aria-controls="project-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => select(i)}
              >
                {item.name}
                {touring && i === active && <i className="tour" />}
              </button>
            ))}
          </div>
          <div className="panel" role="tabpanel" id="project-panel" aria-labelledby={`tab-${project.id}`}>
            <div className="screen" ref={screen} key={project.id}>
              <Scene scene={project.scene} />
            </div>
            <div className="about-project" key={`about-${project.id}`}>
              <div>
                <h3>{project.name}</h3>
                <span className="field">{project.field}</span>
                <p>{project.description}</p>
              </div>
              <div>
                <ul>
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <Link to="/contact" className="btn btn-a">
                  Discuss a similar project
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
