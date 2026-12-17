import type { IndustryData } from '../types/industry.types'

interface IndustryProcessProps {
  data: IndustryData
}

export function IndustryProcess({ data }: IndustryProcessProps) {
  return (
    <section className="sec" id="process">
      <div className="wrap center">
        <span className="eyebrow">Our Process</span>
        <h2 className="title">{data.processTitle}</h2>
        <p className="lead">A simple four-stage method that keeps projects predictable, collaborative and focused on value.</p>
        <div className="steps">
          {data.processSteps.map((step, index) => (
            <div className="step rv" key={step.title}>
              <div className="n">{String(index + 1).padStart(2, '0')}</div>
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
