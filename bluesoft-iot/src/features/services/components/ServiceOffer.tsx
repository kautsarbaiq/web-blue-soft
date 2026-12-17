import { InlineSvg } from '@/components/common/InlineSvg'
import type { ServiceData } from '../types/service.types'

interface ServiceOfferProps {
  data: ServiceData
}

export function ServiceOffer({ data }: ServiceOfferProps) {
  return (
    <section className="sec alt offer" id="offer">
      <div className="wrap center">
        <span className="eyebrow">{data.offerEyebrow}</span>
        <h2 className="title">{data.offerTitle}</h2>
        <p className="lead">{data.offerLead}</p>
        <div className="cards" style={{ textAlign: 'left' }}>
          {data.offerCards.map((card, index) => (
            <article className="card rv" key={card.title}>
              <span className="num">{String(index + 1).padStart(2, '0')}</span>
              <div className="ibox">
                <InlineSvg className="ic" {...card.icon} />
              </div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
