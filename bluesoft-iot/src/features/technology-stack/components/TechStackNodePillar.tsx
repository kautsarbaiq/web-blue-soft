const PROJECTS = [
  { badge: 'PF', name: 'Property Finder' },
  { badge: 'HB', name: 'HotelBeds' },
  { badge: 'HR', name: 'Hotel Runners' },
  { badge: 'YM', name: 'Yas Mall' },
  { badge: 'VG', name: 'Video Guys' },
]

export function TechStackNodePillar() {
  return (
    <section className="sec" id="node-react">
      <div className="wrap pillar">
        <div className="pl-info rv">
          <div className="ibig">
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
          </div>
          <span className="eyebrow">03 &middot; Node.js / React</span>
          <h2 className="title">Fast, Modern Web Platforms</h2>
          <p className="lead">
            Node.js back ends paired with React front ends for high-traffic property, hospitality, retail and media
            products.
          </p>
          <div className="chips">
            {['Node.js', 'React', 'REST APIs', 'Property', 'Hospitality', 'Retail'].map((chip) => (
              <span key={chip}>{chip}</span>
            ))}
          </div>
        </div>
        <div>
          <div className="pgrid two">
            {PROJECTS.map((project) => (
              <div className="pt rv" key={project.name}>
                <span className="pn">{project.badge}</span>
                <div>
                  <b>{project.name}</b>
                  <span>Node.js / React</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
