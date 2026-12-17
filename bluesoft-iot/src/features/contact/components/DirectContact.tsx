import { company, emailHref, mapsHref, mobileHref, officeHref } from '@/config/company'
import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'

export function DirectContact() {
  return (
    <div className="direct rv">
      <h4>Prefer a direct line?</h4>
      <p>Reach us straight away during working hours.</p>
      <a className="row" href={emailHref}>
        <InlineSvg className="ic" {...siteIcons['footer.mail']} /> {company.email}
      </a>
      <a className="row" href={mobileHref}>
        <InlineSvg className="ic" {...siteIcons['footer.phone']} /> {company.mobileLabel}
      </a>
      <a className="row" href={officeHref}>
        <InlineSvg className="ic" {...siteIcons['footer.phone']} /> {company.officeLabel}
      </a>
      <a
        className="row"
        href={mapsHref}
        target="_blank"
        rel="noopener"
      >
        <InlineSvg className="ic" {...siteIcons['footer.location']} /> {company.location}
      </a>
    </div>
  )
}
