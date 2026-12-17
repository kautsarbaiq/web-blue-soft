import { company, emailHref, mobileHref, officeHref } from '@/config/company'
import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'

const infoCards = [
  {
    icon: siteIcons['footer.location'],
    title: 'Visit Us',
    body: (
      <p>
        BLUESOFT IOT SDN BHD
        {company.addressLines.map((line) => (
          <span className="ln" key={line}>
            {line}
          </span>
        ))}
      </p>
    ),
  },
  {
    icon: siteIcons['footer.mail'],
    title: 'Email Us',
    body: (
      <>
        <a className="v" href={emailHref}>
          {company.email}
        </a>
        <p>For projects, partnerships and support</p>
      </>
    ),
  },
  {
    icon: siteIcons['footer.phone'],
    title: 'Call Us',
    body: (
      <>
        <a className="v" href={mobileHref}>
          {company.mobileLabel}
        </a>
        <a className="v" href={officeHref}>
          {company.officeLabel}
        </a>
        <p>Speak with our team directly</p>
      </>
    ),
  },
  {
    icon: siteIcons['ribbon.experience'],
    title: 'Working Hours',
    body: (
      <p>
        Monday &ndash; Friday
        <br />
        9:00 &ndash; 18:00 (MYT)
      </p>
    ),
  },
]

export function ContactInfoStrip() {
  return (
    <section className="contact-info">
      <div className="wrap">
        <div className="grid">
          {infoCards.map((card) => (
            <div className="card rv" key={card.title}>
              <div className="ibox">
                <InlineSvg className="ic" {...card.icon} />
              </div>
              <h3>{card.title}</h3>
              {card.body}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
