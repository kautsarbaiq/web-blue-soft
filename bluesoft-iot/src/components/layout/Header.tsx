import { useEffect, useState, type MouseEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { InlineSvg } from '@/components/common/InlineSvg'
import { LogoMark } from '@/components/common/LogoMark'
import { siteIcons } from '@/assets/icons/siteIcons'
import { company, emailHref, mobileHref } from '@/config/company'

const MOBILE_BREAKPOINT = 1080

const companyLinks = [
  { to: '/how-we-work', label: 'How We Work', icon: siteIcons['companyNav.process'] },
  { to: '/case-studies', label: 'Case Studies', icon: siteIcons['companyNav.caseStudies'] },
  { to: '/client-stories', label: 'Client Stories', icon: siteIcons['companyNav.testimonials'] },
  { to: '/career', label: 'Careers', icon: siteIcons['companyNav.careers'] },
]

export function Header() {
  const { pathname } = useLocation()
  const [stuck, setStuck] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [companyOpen, setCompanyOpen] = useState(false)

  useEffect(() => {
    function onScroll() {
      setStuck(window.scrollY > 80)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function closeMobileNav() {
    setMobileOpen(false)
    setCompanyOpen(false)
  }

  function toggleCompany(e: MouseEvent) {
    e.preventDefault()
    if (window.innerWidth <= MOBILE_BREAKPOINT) setCompanyOpen((open) => !open)
  }

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <div>
            <a href={emailHref}>
              <InlineSvg className="ic" {...siteIcons['topbar.mail']} /> {company.email}
            </a>
            <a href={mobileHref}>
              <InlineSvg className="ic" {...siteIcons['topbar.phone']} /> {company.mobileLabel}
            </a>
          </div>
          <span className="hours">
            <InlineSvg className="ic" {...siteIcons['topbar.clock']} /> {company.hours}
          </span>
        </div>
      </div>

      <header className={`hdr${stuck ? ' stuck' : ''}`}>
        <div className="wrap">
          <Link to="/" className="logo" onClick={closeMobileNav}>
            <LogoMark className="mark" />
            <span>
              BLUESOFT
              <small>IOT SDN BHD</small>
            </span>
          </Link>

          <nav className={`main${mobileOpen ? ' open' : ''}`}>
            <ul>
              <li className={pathname === '/' ? 'on' : undefined}>
                <Link to="/" onClick={closeMobileNav}>
                  Home
                </Link>
              </li>
              <li className={pathname === '/about' ? 'on' : undefined}>
                <Link to="/about" onClick={closeMobileNav}>
                  About
                </Link>
              </li>
              <li className={companyOpen ? 'sub-open' : undefined}>
                <a href="#company" aria-haspopup="true" onClick={toggleCompany}>
                  Company <InlineSvg className="ic" {...siteIcons['nav.chevron']} />
                </a>
                <ul className="drop">
                  {companyLinks.map((item) => (
                    <li key={item.label}>
                      <Link to={item.to} onClick={closeMobileNav}>
                        <InlineSvg className="ic" {...item.icon} /> {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li className={pathname === '/contact' ? 'on' : undefined}>
                <Link to="/contact" onClick={closeMobileNav}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="hdr-r">
            <Link to="/contact" className="btn btn-a" onClick={closeMobileNav}>
              Start a project
            </Link>
            <button type="button" className="icobtn burger" aria-label="Menu" onClick={() => setMobileOpen(true)}>
              <InlineSvg className="ic" {...siteIcons['hdr.burger']} />
            </button>
          </div>
        </div>
      </header>

      <button
        type="button"
        className={`icobtn closeb${mobileOpen ? ' on' : ''}`}
        aria-label="Close"
        style={{ background: 'var(--bg)', color: 'var(--ink)' }}
        onClick={closeMobileNav}
      >
        <InlineSvg className="ic" {...siteIcons['hdr.close']} />
      </button>
      <div className={`scrim${mobileOpen ? ' on' : ''}`} onClick={closeMobileNav} />
    </>
  )
}
