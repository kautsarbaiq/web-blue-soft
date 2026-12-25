import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { InlineSvg } from '@/components/common/InlineSvg'
import { SplitText } from '@/components/common/SplitText'
import { StatCounter } from '@/components/common/StatCounter'
import { showCompanyNumbers } from '@/config/company'
import { siteIcons } from '@/assets/icons/siteIcons'

const stats = [
  { to: 25, suffix: '+', label: 'Projects delivered' },
  { to: 8, suffix: '+', label: 'Expert engineers' },
  { to: 15, suffix: '+', label: 'Years of experience' },
  { to: 9, suffix: '/10', label: 'Client satisfaction' },
]

const builds = [
  { to: '/services/custom-software', icon: siteIcons['servicesMega.mobileApps'], tone: '#1E6FFF', label: 'Custom software and apps' },
  { to: '/services/ai-machine-learning', icon: siteIcons['servicesMega.dataAnalytics'], tone: '#6B45D9', label: 'AI and data' },
  { to: '/services/iot-platforms', icon: siteIcons['mission.mission'], tone: '#C2580A', label: 'IoT and automation' },
  { to: '/services/cloud-devops', icon: siteIcons['servicesMega.cloudDevops'], tone: '#0B7F68', label: 'Cloud platforms' },
]

export function AboutCompany() {
  return (
    <section className="sec alt company" id="company">
      <div className="wrap">
        <div className="company-head">
          <div>
            <span className="pill">About Company</span>
            <h2 className="title">
              <SplitText text="A software partner focused on outcomes, not just code" />
            </h2>
          </div>
          <p className="lead rv">
            Bluesoft IoT Sdn Bhd is a software development company headquartered in Shah Alam, Selangor. Our engineers, designers
            and data scientists build custom software, AI solutions, IoT platforms and cloud-native systems.
          </p>
        </div>

        <div className="company-grid">
          {showCompanyNumbers ? (
          <div className="numbers rv">
            {stats.map((stat) => (
              <div key={stat.label}>
                <StatCounter to={stat.to} suffix={stat.suffix} />
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
          ) : (
            <ul className="builds rv">
              {builds.map((item) => (
                <li key={item.to} style={{ '--tone': item.tone } as CSSProperties}>
                  <Link to={item.to}>
                    <InlineSvg className="ic" {...item.icon} />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <div className="reach rv">
            <InlineSvg viewBox={siteIcons['about.heroArt'].viewBox} icon={siteIcons['about.heroArt'].icon} />
            <div>
              <h3>Local roots, global reach</h3>
              <p>Based in Shah Alam and working with clients worldwide.</p>
            </div>
          </div>
        </div>

        <div className="company-bar rv">
          <p>Small, senior teams that stay close to your business.</p>
          <Link to="/contact" className="btn btn-a">
            Talk to us <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
          </Link>
        </div>
      </div>
    </section>
  )
}
