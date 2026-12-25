import { Link } from 'react-router-dom'
import { InlineSvg } from '@/components/common/InlineSvg'
import { LogoMark } from '@/components/common/LogoMark'
import { siteIcons } from '@/assets/icons/siteIcons'
import { company, emailHref, mapsHref, mobileHref, officeHref, showCompanyNumbers } from '@/config/company'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div>
            <Link to="/" className="logo flogo">
              <LogoMark className="mark" />
              <span>
                BLUESOFT
                <small>IOT SDN BHD</small>
              </span>
            </Link>
            <p className="fabout">
              We craft AI, IoT and cloud-native software that helps organisations automate, connect and grow &mdash;
              engineered in Malaysia for the world.
            </p>
          </div>

          <div>
            <h5>Company</h5>
            <ul>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/#projects">Projects</Link>
              </li>
              <li>
                <Link to="/how-we-work">How We Work</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h5>Get in Touch</h5>
            <ul className="fc">
              <li>
                <span className="ibox">
                  <InlineSvg className="ic" {...siteIcons['footer.location']} />
                </span>
                <span>
                  <b>Office</b>
                  <a className="ln" href={mapsHref} target="_blank" rel="noopener">
                    {company.addressLines.map((line) => (
                      <span className="ln" key={line}>
                        {line}
                      </span>
                    ))}
                  </a>
                </span>
              </li>
              <li>
                <span className="ibox">
                  <InlineSvg className="ic" {...siteIcons['footer.mail']} />
                </span>
                <span>
                  <b>Email</b>
                  <a href={emailHref}>{company.email}</a>
                </span>
              </li>
              <li>
                <span className="ibox">
                  <InlineSvg className="ic" {...siteIcons['footer.phone']} />
                </span>
                <span>
                  <b>Phone</b>
                  <a className="ln" href={mobileHref}>
                    {company.mobileLabel}
                  </a>
                  <a className="ln" href={officeHref}>
                    {company.officeLabel}
                  </a>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="fbadges">
          <span>
            <InlineSvg className="ic" {...siteIcons['footerBadge.secure']} /> Secure by Design
          </span>
          <span>
            <InlineSvg className="ic" {...siteIcons['footerBadge.cloudCert']} /> Cloud Certified Engineers
          </span>
          {showCompanyNumbers && (
            <span>
              <InlineSvg className="ic" {...siteIcons['footerBadge.satisfaction']} /> 9/10 Client Satisfaction
            </span>
          )}
          <span>
            <InlineSvg className="ic" {...siteIcons['footerBadge.worldwide']} /> Serving Clients Worldwide
          </span>
        </div>

        <div className="fbot">
          <span>&copy; {year} BLUESOFT IOT SDN BHD. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
