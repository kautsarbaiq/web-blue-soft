import { InlineSvg } from '@/components/common/InlineSvg'
import { SplitText } from '@/components/common/SplitText'
import { siteIcons } from '@/assets/icons/siteIcons'

const principles = [
  {
    icon: siteIcons['mission.mission'],
    title: 'Our mission',
    desc: 'Turn complex technology into dependable software that helps organisations automate, connect and grow.',
  },
  {
    icon: siteIcons['mission.vision'],
    title: 'Our vision',
    desc: 'To be the most trusted AI, IoT and cloud engineering partner in Southeast Asia.',
  },
  {
    icon: siteIcons['mission.values'],
    title: 'Our values',
    desc: 'Transparency, ownership and continuous learning. We finish what we start.',
  },
]

export function Purpose() {
  return (
    <section className="sec" id="mission">
      <div className="wrap about">
        <div>
          <span className="pill">Welcome To Our Company</span>
          <h2 className="title">
            <SplitText text="Connecting people, devices and intelligent software" />
          </h2>
          <div className="glance">
            {principles.map((item) => (
              <div className="g rv" key={item.title}>
                <span className="ibox">
                  <InlineSvg className="ic" {...item.icon} />
                </span>
                <div>
                  <b>{item.title}</b>
                  <span>{item.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="intro-art rv">
          <InlineSvg
            viewBox={siteIcons['about.introArt'].viewBox}
            icon={siteIcons['about.introArt'].icon}
            role="img"
            aria-label="Bluesoft headquarters and delivery network"
          />
        </div>
      </div>
    </section>
  )
}
