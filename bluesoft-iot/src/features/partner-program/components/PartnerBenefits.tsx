const BENEFITS = [
  {
    num: '01',
    title: 'Attractive Revenue Share',
    body: 'Transparent commission on every closed project, paid on a predictable schedule with clear reporting.',
    icon: <><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>,
  },
  {
    num: '02',
    title: 'Deal Registration Protection',
    body: 'Register an opportunity once and it is protected, so your effort and your client relationship stay yours.',
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  },
  {
    num: '03',
    title: 'Pre-Sales Engineering Support',
    body: 'Our solution architects join discovery calls, scope the work and build proposals alongside you.',
    icon: <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />,
  },
  {
    num: '04',
    title: 'Training & Enablement',
    body: 'Product briefings, solution playbooks and technical sessions that keep your team confident and current.',
    icon: <><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></>,
  },
  {
    num: '05',
    title: 'Joint Marketing',
    body: 'Co-branded case studies, webinars and campaigns that put your name in front of the right buyers.',
    icon: <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></>,
  },
  {
    num: '06',
    title: 'Dedicated Partner Manager',
    body: 'One named contact to unblock deals, coordinate delivery and help plan your growth with us.',
    icon: <><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="4" /><line x1="4.93" y1="4.93" x2="9.17" y2="9.17" /><line x1="14.83" y1="14.83" x2="19.07" y2="19.07" /><line x1="14.83" y1="9.17" x2="19.07" y2="4.93" /><line x1="4.93" y1="19.07" x2="9.17" y2="14.83" /></>,
  },
]

export function PartnerBenefits() {
  return (
    <section className="sec" id="benefits">
      <div className="wrap center">
        <span className="eyebrow">Why Partner With Us</span>
        <h2 className="title">Everything You Need to Win and Deliver Together</h2>
        <p className="lead">
          We handle the engineering depth so you can focus on client relationships &mdash; with the commercial
          support and enablement to make every deal easier.
        </p>
        <div className="cards" style={{ textAlign: 'left' }}>
          {BENEFITS.map((b) => (
            <article className="card rv" key={b.num}>
              <span className="num">{b.num}</span>
              <div className="ibox">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {b.icon}
                </svg>
              </div>
              <h3>{b.title}</h3>
              <p>{b.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
