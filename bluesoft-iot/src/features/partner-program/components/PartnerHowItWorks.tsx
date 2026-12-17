const STEPS = [
  { n: '01', title: 'Apply', body: 'Tell us about your business and the clients you serve. We reply within two business days.' },
  { n: '02', title: 'Onboard', body: 'Meet your partner manager, access the portal and complete a short enablement session.' },
  { n: '03', title: 'Collaborate', body: 'Register opportunities and bring our architects into calls to scope and propose together.' },
  { n: '04', title: 'Earn & Grow', body: 'Get paid on closed deals and review your results to move up to the next tier.' },
]

export function PartnerHowItWorks() {
  return (
    <section className="sec" id="how">
      <div className="wrap center">
        <span className="eyebrow">How It Works</span>
        <h2 className="title">From Application to First Deal in Four Steps</h2>
        <p className="lead">A simple, transparent path designed to get you productive quickly.</p>
        <div className="steps">
          {STEPS.map((s) => (
            <div className="step rv" key={s.n}>
              <div className="n">{s.n}</div>
              <h4>{s.title}</h4>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
