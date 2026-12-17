import { InlineSvg } from '@/components/common/InlineSvg'
import type { IndustryData } from '../types/industry.types'

interface IndustryUseCasesProps {
  data: IndustryData
}

export function IndustryUseCases({ data }: IndustryUseCasesProps) {
  return (
    <section className="sec alt" id="usecases">
      <div className="wrap center">
        <span className="eyebrow">Use Cases</span>
        <h2 className="title">{data.useCasesTitle}</h2>
        <p className="lead">Typical scenarios where our teams deliver measurable improvements.</p>
        <div className="proj">
          {data.useCases.map((useCase) => (
            <div className="pj rv" key={useCase.title}>
              <span className="big">
                <InlineSvg className="ic" {...useCase.icon} />
              </span>
              <span className="ico">
                <InlineSvg className="ic" {...useCase.icon} />
              </span>
              <div className="cap">
                <small>{useCase.tag}</small>
                <h4>{useCase.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
