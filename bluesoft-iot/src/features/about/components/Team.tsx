import type { CSSProperties, ReactNode } from 'react'
import { SplitText } from '@/components/common/SplitText'

interface TeamArea {
  title: string
  text: string
  tone: string
  icon: ReactNode
  /** Add the real person here and the card shows them. `photo` is a path in /public, such as /team/name.jpg. */
  lead?: { name: string; role: string; photo?: string }
}

const areas: TeamArea[] = [
  {
    title: 'Strategy & partnerships',
    text: 'Learns how your business works and keeps the project tied to your goals.',
    tone: '#1E6FFF',
    icon: <path d="M12 3v18M12 4h7l-2 3 2 3h-7M8 21h8M5 14l4-3" />,
  },
  {
    title: 'Architecture & security',
    text: 'Designs the system, sets quality standards and protects your data.',
    tone: '#6B45D9',
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4" />,
  },
  {
    title: 'AI & data',
    text: 'Builds machine learning, computer vision and generative AI into your tools.',
    tone: '#C2580A',
    icon: <path d="M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 9V4M12 20v-5M9.4 13.5 5 16M19 8l-4.4 2.5M9.4 10.5 5 8M19 16l-4.4-2.5" />,
  },
  {
    title: 'Project delivery',
    text: 'Plans the work, shows you progress and stays with you through launch.',
    tone: '#0B7F68',
    icon: <path d="M4 5h9M4 12h7M4 19h9M16 6l2 2 4-4M16 18l2 2 4-4" />,
  },
]

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')

export function Team() {
  return (
    <section className="sec" id="team">
      <div className="wrap center">
        <span className="pill">Meet Our Team</span>
        <h2 className="title">
          <SplitText text="The team behind Bluesoft" />
        </h2>
        <p className="lead">One team covers every part of your project, from the first meeting to support after launch.</p>
        <div className="crew">
          {areas.map(({ title, text, tone, icon, lead }, i) => (
            <article className="rv" key={title} style={{ '--tone': tone, '--d': `${i * 90}ms` } as CSSProperties}>
              <div className="face">
                <i className="ring" />
                {lead?.photo ? (
                  <img src={lead.photo} alt={lead.name} loading="lazy" />
                ) : (
                  <span className="mark">
                    {lead ? initials(lead.name) : <svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>}
                  </span>
                )}
              </div>
              <h3>{lead?.name ?? title}</h3>
              {lead && <span className="role">{lead.role}</span>}
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
