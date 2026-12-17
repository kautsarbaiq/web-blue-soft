import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'

const testimonials = [
  {
    initials: 'RK',
    quote:
      'Secure, stable and beautifully designed. Bluesoft was a dependable partner from the first workshop through to ongoing support.',
    name: 'Raj Kumar',
    role: 'Head of IT, Healthcare Provider',
  },
  {
    initials: 'NA',
    quote:
      'They understood our operations quickly and delivered a platform our field teams actually enjoy using. Communication was honest throughout.',
    name: 'Nurul Aina',
    role: 'Operations Director, Plantation Group',
  },
  {
    initials: 'DL',
    quote:
      'The move to the cloud was smooth and the results were immediate — faster releases, fewer incidents and a far calmer engineering team.',
    name: 'Daniel Lim',
    role: 'VP Engineering, Payments Company',
  },
]

export function CaseStudiesTestimonials() {
  return (
    <section className="sec alt" id="testimonials">
      <div className="wrap center">
        <span className="eyebrow">Client Voices</span>
        <h2 className="title">Trusted by Teams Across the Region</h2>
        <p className="lead">
          What leaders say about working with Bluesoft IoT from first workshop to long-term support.
        </p>
        <div className="tgrid" style={{ textAlign: 'left' }}>
          {testimonials.map((t) => (
            <div className="tc rv" key={t.name}>
              <div className="stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <InlineSvg key={i} className="ic" {...siteIcons['csTestimonial.star']} />
                ))}
              </div>
              <p>{t.quote}</p>
              <div className="who">
                <div className="av">{t.initials}</div>
                <div>
                  <b>{t.name}</b>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
