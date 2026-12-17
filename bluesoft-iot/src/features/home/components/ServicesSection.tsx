import { Link } from 'react-router-dom'
import { SplitText } from '@/components/common/SplitText'
import { siteIcons } from '@/assets/icons/siteIcons'
import { InlineSvg } from '@/components/common/InlineSvg'
import { CodeStudio } from './CodeStudio'
import { NeuralSphere } from './NeuralSphere'
import { PickAndPlace } from './PickAndPlace'

const more = [
  { icon: 'mobileApps', to: '/services/mobile-apps', title: 'Mobile apps', text: 'iOS and Android apps with offline support and solid back-ends.' },
  { icon: 'cloudDevops', to: '/services/cloud-devops', title: 'Cloud & DevOps', text: 'Migration, containers and CI/CD on AWS, Azure and Google Cloud.' },
  { icon: 'dataAnalytics', to: '/services/data-analytics', title: 'Data & analytics', text: 'Pipelines and dashboards that turn raw data into decisions.' },
  { icon: 'security', to: '/services/penetration-testing', title: 'Security testing', text: 'Penetration tests and code review before attackers get there.' },
]

export function ServicesSection() {
  return (
    <section className="sec home-services" id="services">
      <div className="wrap">
        <div className="head">
          <h2 className="title"><SplitText text="One team for the code, the intelligence and the machines" /></h2>
        </div>
        <div className="bento">
          <Link to="/services/custom-software" className="cell software">
            <div className="text">
              <h3>Custom software</h3>
              <p>Web platforms, ERP and business systems, tested and shipped through an automated pipeline.</p>
            </div>
            <CodeStudio />
          </Link>
          <Link to="/services/ai-machine-learning" className="cell ai">
            <div className="visual">
              <NeuralSphere />
            </div>
            <div className="text">
              <h3>AI &amp; machine learning</h3>
              <p>Chatbots, computer vision and forecasting built into the tools you already use.</p>
            </div>
          </Link>
          <Link to="/services/iot-platforms" className="cell automation">
            <div className="visual">
              <PickAndPlace />
            </div>
            <div className="text">
              <h3>Automation &amp; IoT</h3>
              <p>Sensors, gateways and machines connected to live dashboards, so work moves without manual steps.</p>
            </div>
          </Link>
          <ul className="more">
            {more.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>
                  <InlineSvg className="ic" {...(item.icon === 'security' ? siteIcons['footerBadge.secure'] : siteIcons[`servicesMega.${item.icon}`])} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
