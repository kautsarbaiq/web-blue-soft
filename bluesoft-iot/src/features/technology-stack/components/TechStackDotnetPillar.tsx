import { dotnetProjectGroups } from '../data/dotnetProjects'

export function TechStackDotnetPillar() {
  return (
    <section className="sec alt" id="dotnet">
      <div className="wrap pillar flip">
        <div>
          {dotnetProjectGroups.map((group) => (
            <div key={group.label}>
              <p className="sub">{group.label}</p>
              <div className="pgrid">
                {group.projects.map((project) => (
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
          ))}
        </div>
        <div className="pl-info rv">
          <div className="ibig">
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
          </div>
          <span className="eyebrow">02 &middot; .NET Ecosystem</span>
          <h2 className="title">Enterprise-Grade Systems Built on .NET</h2>
          <p className="lead">
            Our largest body of work &mdash; 22 platforms spanning travel portals, banks, CRMs, HR, ERP and real
            estate for clients across Malaysia, the Middle East, Singapore and Pakistan.
          </p>
          <div className="chips">
            {['.NET', 'C#', 'ASP.NET Core', 'Banking', 'Travel', 'CRM', 'HRMS', 'ERP'].map((chip) => (
              <span key={chip}>{chip}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
