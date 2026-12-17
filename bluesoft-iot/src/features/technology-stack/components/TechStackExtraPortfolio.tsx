const MARQUEE_TAGS = ['Ollama', 'RAG', 'Semantic Kernel', 'Azure AI Foundry', 'MCP', 'Agent Framework', '.NET', 'C#', 'Node.js', 'React', 'Java', 'Spring Boot', 'C++']

export function TechStackExtraPortfolio() {
  return (
    <>
      <section className="sec" id="mobile-desktop">
        <div className="wrap center">
          <span className="eyebrow">Also in Our Portfolio</span>
          <h2 className="title">Mobile &amp; Desktop Applications</h2>
          <p className="lead">Beyond the web, we have shipped a mobile app and a native desktop system.</p>
          <div className="cards" style={{ textAlign: 'left', gridTemplateColumns: 'repeat(2,1fr)', maxWidth: '860px', marginInline: 'auto' }}>
            <article className="card rv">
              <span className="num">01</span>
              <div className="ibox">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="6" y="2" width="12" height="20" rx="3" />
                  <line x1="11" y1="18" x2="13" y2="18" />
                </svg>
              </div>
              <h3>Sikka Mobile App</h3>
              <p>A mobile application from our delivered portfolio.</p>
            </article>
            <article className="card rv">
              <span className="num">02</span>
              <div className="ibox">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
              <h3>Sales System &mdash; Lakson Group</h3>
              <p>A desktop sales application for Lakson Group, written in C++.</p>
              <div className="chips">
                <span>C++</span>
                <span>Desktop App</span>
              </div>
            </article>
          </div>
        </div>
      </section>
      <div className="tech">
        <div className="mq">
          {[...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, index) => (
            <span key={`${tag}-${index}`}>{tag}</span>
          ))}
        </div>
      </div>
    </>
  )
}
