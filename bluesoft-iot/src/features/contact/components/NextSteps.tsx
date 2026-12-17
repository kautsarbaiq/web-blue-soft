const steps = [
  {
    title: 'We review your brief',
    detail: 'An engineer reads your message and replies within one business day.',
  },
  {
    title: 'Discovery call',
    detail: 'A free 30-minute call to understand goals, constraints and success measures.',
  },
  {
    title: 'Proposal & estimate',
    detail: 'You receive a scoped plan with timeline, team and transparent pricing.',
  },
]

export function NextSteps() {
  return (
    <div className="whatnext rv">
      <span className="eyebrow">What happens next</span>
      <h3>From hello to a clear plan</h3>
      <ol>
        {steps.map((step) => (
          <li key={step.title}>
            <div>
              <b>{step.title}</b>
              <span>{step.detail}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
