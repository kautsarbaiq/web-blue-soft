import { company, mapsHref } from '@/config/company'
import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'

const checks = [
  'Free discovery call or on-site workshop',
  'Remote-friendly across time zones',
  'NDA signed before we discuss ideas',
]

export function ContactOffice() {
  return (
    <section className="sec alt" id="office">
      <div className="wrap office">
        <div className="rv">
          <span className="eyebrow">Our Office</span>
          <h2 className="title">Find Us in {company.city}</h2>
          <p>
            Bluesoft IoT is engineered in Malaysia and works with clients across Southeast Asia and beyond. Visit us
            in person, or meet your team over video &mdash; whichever suits you.
          </p>
          <address className="office-address">
            <b>{company.name}</b>
            {company.addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <ul className="checks">
            {checks.map((item) => (
              <li key={item}>
                <InlineSvg className="ic" {...siteIcons['misc.check']} /> {item}
              </li>
            ))}
          </ul>
          <a
            href={mapsHref}
            target="_blank"
            rel="noopener"
            className="btn btn-a"
          >
            Get Directions <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
          </a>
        </div>
        <div className="mapbox rv">
          <InlineSvg
            viewBox={siteIcons['contact.mapArt'].viewBox}
            icon={siteIcons['contact.mapArt'].icon}
            role="img"
            aria-label={`Stylised map showing the ${company.city} office location`}
          />
          <div className="pill">
            <b>Mon &ndash; Fri</b>
            <span>9:00 &ndash; 18:00 MYT</span>
          </div>
        </div>
      </div>
    </section>
  )
}
