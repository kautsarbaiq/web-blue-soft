const steps = [
  { n: '1', title: 'Reach Out', text: 'Send us a message by form, email or phone with the details of your request.' },
  {
    n: '2',
    title: 'We Acknowledge',
    text: 'Our team confirms receipt and assigns the right specialist within one business day.',
  },
  {
    n: '3',
    title: 'Investigate & Fix',
    text: 'We reproduce, diagnose and resolve — keeping you informed along the way.',
  },
  {
    n: '4',
    title: 'Confirm & Learn',
    text: 'You confirm the outcome, and we feed what we learned back into better service.',
  },
]

export function HelpCenterHowItWorks() {
  return (
    <section className="sec" id="how">
      <div className="wrap center rv">
        <span className="eyebrow">How Support Works</span>
        <h2 className="title">From Question to Resolution</h2>
        <p className="lead">A simple, transparent path so you always know what happens next.</p>
        <div className="hc-steps">
          {steps.map((step) => (
            <div className="hc-step" key={step.n}>
              <div className="n">{step.n}</div>
              <h4>{step.title}</h4>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
