import { Link } from 'react-router-dom'
import { siteIcons } from '@/assets/icons/siteIcons'
import { InlineSvg } from '@/components/common/InlineSvg'

const QUICK_LINKS = [
  {
    to: '#agentic-ai',
    title: 'Agentic AI & LLM Systems',
    sub: 'RAG on Ollama · Agent Framework · MCP',
    icon: <path d="M3 8h18v12H3z M12 8V4 M12 3a1 1 0 1 0 0 2 1 1 0 0 0 0-2 M8.5 14a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4 M15.5 14a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4" />,
  },
  {
    to: '#dotnet',
    title: '.NET Ecosystem',
    sub: '22 enterprise & travel platforms',
    icon: <path d="M12 2 2 7l10 5 10-5-10-5ZM2 17l10 5 10-5M2 12l10 5 10-5" />,
  },
  {
    to: '#node-react',
    title: 'Node.js / React',
    sub: 'Property, hotel & media platforms',
    icon: <path d="M16 18 22 12 16 6M8 6 2 12 8 18" />,
  },
  {
    to: '#java-spring',
    title: 'Java Spring Boot / React',
    sub: 'E-commerce, POS, NGO & academic sites',
    icon: <path d="M2 3h20v8H2zM2 13h20v8H2zM6 7h.01M6 17h.01" />,
  },
]

export function TechStackHero() {
  return (
    <section className="phero">
      <span className="blob b1" />
      <span className="blob b2" />
      <div className="wrap">
        <div>
          <nav className="crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <InlineSvg className="ic" {...siteIcons['nav.chevron']} />
            <span>Resources</span>
            <InlineSvg className="ic" {...siteIcons['nav.chevron']} />
            <span>Technology Stack</span>
          </nav>
          <span className="tag">
            <i /> Resources &middot; Technology Stack
          </span>
          <h1>
            The Technology Behind <em>Every Product</em> We Ship
          </h1>
          <p>
            From offline RAG assistants and multi-agent workflows to banking, travel, ERP and e-commerce platforms
            &mdash; here is the stack our engineers use and the real systems we have delivered with it.
          </p>
          <div className="cta">
            <a href="#agentic-ai" className="btn btn-a">
              Explore the Stack <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
            </a>
            <Link to="/contact" className="btn btn-o">
              Talk to Our Team
            </Link>
          </div>
        </div>
        <div className="hstack">
          {QUICK_LINKS.map((link) => (
            <a href={link.to} key={link.to}>
              <span className="ibox">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {link.icon}
                </svg>
              </span>
              <div>
                <b>{link.title}</b>
                <span>{link.sub}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
