const PROJECTS = [
  { badge: 'BG', name: 'Buyagift', caption: 'E-commerce' },
  { badge: 'PS', name: 'POS System', caption: 'Point of sale' },
  { badge: 'CO', name: 'Coptic Orphan', caption: 'USA NGO website' },
  { badge: 'AC', name: 'Austin College – Texas', caption: 'Academic website' },
]

export function TechStackJavaPillar() {
  return (
    <section className="sec alt" id="java-spring">
      <div className="wrap pillar flip">
        <div>
          <div className="pgrid two">
            {PROJECTS.map((project) => (
              <div className="pt rv" key={project.name}>
                <span className="pn">{project.badge}</span>
                <div>
                  <b>{project.name}</b>
                  <span>{project.caption}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="pl-info rv">
          <div className="ibig">
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="3" width="20" height="8" rx="2" />
              <rect x="2" y="13" width="20" height="8" rx="2" />
              <line x1="6" y1="7" x2="6.01" y2="7" />
              <line x1="6" y1="17" x2="6.01" y2="17" />
            </svg>
          </div>
          <span className="eyebrow">04 &middot; Java Spring Boot / React</span>
          <h2 className="title">Reliable Java Back Ends, Rich React Front Ends</h2>
          <p className="lead">
            Spring Boot services behind React interfaces for e-commerce, point-of-sale, non-profit and academic
            websites.
          </p>
          <div className="chips">
            {['Java', 'Spring Boot', 'React', 'E-commerce', 'POS', 'NGO', 'Academic'].map((chip) => (
              <span key={chip}>{chip}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
