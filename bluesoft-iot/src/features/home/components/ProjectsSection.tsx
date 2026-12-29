import { useRef, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { SplitText } from '@/components/common/SplitText'
import { useInView } from '@/hooks/useInView'
import { projects, type Project } from '../data/projects'
import { Scene } from './scenes'

export function ProjectsSection() {
  return (
    <section className="sec alt home-projects" id="projects">
      <div className="wrap">
        <div className="head">
          <h2 className="title"><SplitText text="Projects we have built" /></h2>
          <p className="lead">Six solutions for factories, fleets, communities and back offices.</p>
        </div>
        <ul className="project-grid">
          {projects.map((project) => (
            <li key={project.id} style={{ '--tone': project.tone } as CSSProperties}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const screen = useRef<HTMLDivElement>(null)
  // Six illustrations share the page, so only the ones on screen keep moving.
  const inView = useInView(screen, 0.15)

  return (
    <article className="project">
      <div className={`screen${inView ? '' : ' paused'}`} ref={screen}>
        <Scene scene={project.scene} />
      </div>
      <div className="name">
        <h3>{project.name}</h3>
        <span className="field">{project.field}</span>
      </div>
      <p>{project.description}</p>
      <ul className="points">
        {project.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <Link to="/contact" className="ask" aria-label={`Discuss a project like ${project.name}`}>
        Discuss a similar project
      </Link>
    </article>
  )
}
