import { showCompanyNumbers } from '@/config/company'
import { emailHref } from '@/config/company'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { siteIcons } from '@/assets/icons/siteIcons'
import { InlineSvg } from '@/components/common/InlineSvg'
import { useScrollReveal } from '@/hooks/useScrollReveal'

const webIcon = { viewBox: '0 0 24 24', icon: '<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>' }
const phoneIcon = { viewBox: '0 0 24 24', icon: '<rect x="5" y="2" width="14" height="20" rx="2"></rect><path d="M12 18h.01"></path>' }
const apiIcon = { viewBox: '0 0 24 24', icon: '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline><line x1="14" y1="4" x2="10" y2="20"></line>' }
const networkIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="9" y="2" width="6" height="6" rx="1"></rect><rect x="2" y="16" width="6" height="6" rx="1"></rect><rect x="16" y="16" width="6" height="6" rx="1"></rect><path d="M12 8v4M5 16v-4h14v4"></path>',
}
const cloudIcon = { viewBox: '0 0 24 24', icon: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>' }
const wifiIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0"></path><circle cx="12" cy="20" r="1"></circle>',
}
const chipIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"></path>',
}
const codeIcon = { viewBox: '0 0 24 24', icon: '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>' }
const aiChipIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="3" y="8" width="18" height="12" rx="3"></rect><path d="M12 8V4"></path><circle cx="12" cy="3" r="1"></circle><circle cx="8.5" cy="14" r="1.2"></circle><circle cx="15.5" cy="14" r="1.2"></circle>',
}
const radarIcon = { viewBox: '0 0 24 24', icon: '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>' }
const peopleIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>',
}
const keyIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.78 7.78 5.5 5.5 0 0 1 7.78-7.78zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>',
}
const shieldCheckIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline>',
}
const eyeIcon = { viewBox: '0 0 24 24', icon: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>' }
const bankIcon = { viewBox: '0 0 24 24', icon: '<path d="M3 21h18M5 21V10m4 11V10m6 11V10m4 11V10M2 10l10-7 10 7z"></path>' }
const heartIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>',
}
const cartIcon = {
  viewBox: '0 0 24 24',
  icon: '<circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>',
}
const factoryIcon = { viewBox: '0 0 24 24', icon: '<path d="M2 20V8l6 4V8l6 4V4h4v16z"></path><line x1="2" y1="20" x2="22" y2="20"></line>' }
const govIcon = { viewBox: '0 0 24 24', icon: '<path d="M3 21h18M4 21V9l8-6 8 6v12M9 21v-6h6v6"></path>' }
const antennaIcon = {
  viewBox: '0 0 24 24',
  icon: '<circle cx="12" cy="12" r="2"></circle><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"></path>',
}
const gradCapIcon = { viewBox: '0 0 24 24', icon: '<path d="M22 10L12 5 2 10l10 5 10-5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path>' }

const services = [
  { icon: webIcon, title: 'Web Application Penetration Testing', desc: 'In-depth manual testing of web apps and portals against the OWASP Top 10 and beyond — injection, broken access control, authentication and session flaws, business-logic abuse and more.' },
  { icon: phoneIcon, title: 'Mobile App Penetration Testing', desc: 'iOS and Android app assessment covering insecure storage, weak cryptography, reverse engineering, runtime tampering, certificate-pinning bypass and back-end API weaknesses, aligned with OWASP MASVS.' },
  { icon: apiIcon, title: 'API & Microservices Testing', desc: 'REST, GraphQL, SOAP and gRPC testing for broken object-level authorisation, mass assignment, excessive data exposure, rate-limit gaps and token handling, per the OWASP API Security Top 10.' },
  { icon: networkIcon, title: 'Network Penetration Testing', desc: 'External and internal assessments that find exposed services, weak configurations, outdated systems, credential reuse and lateral-movement paths across your servers, firewalls and endpoints.' },
  { icon: cloudIcon, title: 'Cloud Security Testing', desc: 'Testing and configuration review for AWS, Microsoft Azure and Google Cloud — IAM privilege escalation, public storage, exposed secrets, insecure serverless, containers and Kubernetes.' },
  { icon: wifiIcon, title: 'Wireless & Wi-Fi Testing', desc: 'Assessment of corporate and guest wireless networks: weak encryption, rogue access points, evil-twin exposure, segmentation failures and insecure 802.1X deployments.' },
  { icon: chipIcon, title: 'IoT, Embedded & Firmware Testing', desc: 'Our home turf. Hardware interfaces (UART, JTAG, SPI), firmware extraction and analysis, BLE/Zigbee/LoRa/MQTT protocols, insecure OTA updates and device-to-cloud channels.' },
  { icon: codeIcon, title: 'Secure Source Code Review', desc: 'Manual and tool-assisted review of your code to catch insecure patterns, hard-coded secrets, unsafe dependencies and design flaws early — before they ever reach production.' },
  { icon: aiChipIcon, title: 'AI & LLM Security Testing', desc: 'Adversarial testing of chatbots, copilots and ML pipelines: prompt injection, data leakage, insecure plug-ins and agents, model abuse and training-data risks (OWASP Top 10 for LLMs).' },
  { icon: radarIcon, title: 'Red Team Engagement', desc: 'Goal-driven, multi-vector simulation of a real adversary across people, process and technology, testing how well your team detects, responds and recovers — without pre-warning the defenders.' },
  { icon: peopleIcon, title: 'Social Engineering & Phishing Simulation', desc: 'Authorised phishing, vishing and pretexting campaigns that measure awareness, followed by practical staff training and reporting-culture guidance.' },
  { icon: keyIcon, title: 'Active Directory & Identity Review', desc: 'Assessment of AD, Entra ID and SSO configurations: Kerberos weaknesses, excessive privileges, misconfigured trusts and attack paths to domain admin.' },
]

const whyFeats = [
  { title: 'Builders who break things', desc: 'We engineer software daily, so we know where real-world designs go wrong.' },
  { title: 'Manual first, tools second', desc: 'Scanners support us; human creativity finds the flaws that matter.' },
  { title: 'Safe, controlled testing', desc: 'Rules of engagement, agreed windows and immediate alerts on critical findings.' },
  { title: 'Fix-focused reporting', desc: 'Clear evidence, ranked priorities and a free re-test to close the loop.' },
]

const methodology = [
  { title: 'Scoping & Rules of Engagement', desc: 'We agree objectives, in-scope assets, test windows, contacts and written authorisation, so every action is safe, legal and expected.' },
  { title: 'Reconnaissance & Threat Modelling', desc: 'We map your attack surface and model realistic attacker goals, so testing time goes where the real risk is.' },
  { title: 'Vulnerability Discovery', desc: 'Automated scanners find the easy wins; our engineers go further with manual probing for logic flaws that tools miss.' },
  { title: 'Controlled Exploitation', desc: 'We safely prove impact — chaining weaknesses, escalating access and showing what an attacker could really reach — without harming live services.' },
  { title: 'Reporting & Debrief', desc: 'A clear report for executives and engineers alike, plus a walkthrough call to explain every finding and answer questions.' },
  { title: 'Remediation Support & Re-test', desc: 'We guide your team on fixes and re-test the remediated issues to confirm they are truly closed.' },
]

const approaches = [
  { icon: eyeIcon, title: 'Black-Box Testing', desc: 'We start with no inside knowledge — just like an external attacker. Best for validating your real-world perimeter and what the internet can see.' },
  { icon: peopleIcon, title: 'Grey-Box Testing', desc: 'We test with limited access, such as a standard user account. The most popular choice: realistic depth with efficient use of time.' },
  { icon: codeIcon, title: 'White-Box Testing', desc: 'We get full access to architecture, documentation and source code for the deepest, most thorough coverage of complex systems.' },
]

const deliverables = [
  'Executive summary with business-impact language',
  'Detailed technical findings with severity ratings (CVSS)',
  'Proof-of-concept evidence and step-by-step reproduction',
  'Prioritised, practical remediation recommendations',
  'Mapping to OWASP, NIST and your compliance controls',
  'Walkthrough debrief call with our testers',
  'Free re-test of fixed vulnerabilities',
  'Attestation / letter of assurance on request',
]

const engagementOptions = [
  { title: 'One-off Assessment', desc: 'A scoped test before a launch, audit or major release.' },
  { title: 'Annual / Periodic Programme', desc: 'Scheduled testing through the year to match your release cycle.' },
  { title: 'DevSecOps-Integrated', desc: 'Security testing built into your CI/CD pipeline and sprint cadence.' },
  { title: 'On-Demand Retainer', desc: 'A trusted team on call for new features, incidents and ad-hoc checks.' },
]

const severityRows = [
  { level: 'Critical', color: '#ff6b6b', cvss: '9.0 – 10.0', meaning: 'Full compromise or mass data exposure is possible.', response: 'Fix immediately' },
  { level: 'High', color: '#ff9f6b', cvss: '7.0 – 8.9', meaning: 'Serious impact on confidentiality, integrity or availability.', response: 'Within ~7 days' },
  { level: 'Medium', color: '#FFB84D', cvss: '4.0 – 6.9', meaning: 'Exploitable under specific conditions or needs prior access.', response: 'Within ~30 days' },
  { level: 'Low', color: '#5FA2FF', cvss: '0.1 – 3.9', meaning: 'Limited impact; weakens defence in depth.', response: 'Within ~90 days' },
  { level: 'Info', color: '#4ade80', cvss: '—', meaning: 'Best-practice observations and hardening advice.', response: 'Plan as convenient' },
]

const standards = ['OWASP Top 10', 'OWASP ASVS', 'OWASP MASVS', 'OWASP API Top 10', 'OWASP Top 10 for LLMs', 'PTES', 'NIST SP 800-115', 'OSSTMM', 'MITRE ATT&CK', 'CVSS', 'CIS Benchmarks', 'ISO/IEC 27001', 'PCI DSS', 'SOC 2', 'Malaysia PDPA', 'BNM RMiT']

const industries = [
  { icon: bankIcon, title: 'Banking & Fintech', desc: 'Payment apps, core systems and open-API platforms.' },
  { icon: heartIcon, title: 'Healthcare', desc: 'Patient portals, medical devices and health records.' },
  { icon: cartIcon, title: 'E-commerce & Retail', desc: 'Storefronts, checkouts and customer data.' },
  { icon: factoryIcon, title: 'Manufacturing & IoT', desc: 'Industrial gateways, sensors and smart devices.' },
  { icon: govIcon, title: 'Government & Public Sector', desc: 'Citizen services and critical infrastructure.' },
  { icon: cloudIcon, title: 'SaaS & Startups', desc: 'Multi-tenant platforms and fast release cycles.' },
  { icon: antennaIcon, title: 'Telecom', desc: 'Networks, subscriber platforms and APIs.' },
  { icon: gradCapIcon, title: 'Education', desc: 'Learning platforms and student data.' },
]

const faqs = [
  {
    q: 'What is the difference between a vulnerability scan and a penetration test?',
    a: 'A vulnerability scan is an automated check that lists known weaknesses. A penetration test goes further: our engineers manually validate those weaknesses, chain them together and safely demonstrate the real business impact, including logic flaws that scanners cannot see.',
  },
  {
    q: 'How long does a penetration test take?',
    a: 'It depends on scope. A single web application or network segment commonly takes one to two weeks of testing, while larger or multi-system engagements take longer. We give you a clear timeline in the proposal once scope is agreed.',
  },
  {
    q: 'Will testing disrupt our live systems?',
    a: 'Our approach is safe by design. We agree rules of engagement and testing windows up front, avoid destructive actions, and can test staging environments or off-peak hours. If we find anything critical, we notify you immediately instead of waiting for the final report.',
  },
  {
    q: 'What do you need from us to get started?',
    a: 'A signed authorisation and NDA, a list of in-scope targets (URLs, IP ranges, apps or devices), test accounts for grey-box testing, and a technical point of contact. We help you prepare all of it during scoping.',
  },
  {
    q: 'How often should we test?',
    a: 'At least once a year and after major changes such as a new release, infrastructure migration or acquisition. Many clients also test before launch and align testing to compliance cycles.',
  },
  {
    q: 'Do you provide re-testing after we fix the issues?',
    a: 'Yes. Re-testing of the vulnerabilities we reported is included, so you can prove that fixes work and update your report for auditors.',
  },
  {
    q: 'How do you protect our data and findings?',
    a: 'Everything is covered by NDA. Findings are shared only through encrypted channels with named recipients, test data is minimised, and our reports and evidence are securely handled and retained according to your instructions.',
  },
  {
    q: 'Can the report help with compliance?',
    a: 'Yes. We map findings to frameworks such as ISO/IEC 27001, PCI DSS, SOC 2, PDPA and BNM RMiT, and can provide an attestation letter that supports your audit evidence.',
  },
]

const techStack = ['Burp Suite', 'OWASP ZAP', 'Nmap', 'Metasploit', 'Nessus', 'Wireshark', 'Frida', 'MobSF', 'Nuclei', 'sqlmap', 'BloodHound', 'Ghidra', 'Kali Linux', 'Postman', 'Hashcat', 'Aircrack-ng', 'Binwalk', 'Semgrep']

export default function PenetrationTestingPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  useScrollReveal(containerRef)

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Penetration Testing Services — BLUESOFT IOT SDN BHD'

    const meta = document.querySelector('meta[name="description"]')
    const previousDescription = meta?.getAttribute('content') ?? null
    meta?.setAttribute(
      'content',
      'BLUESOFT IOT SDN BHD provides penetration testing for web, mobile, API, network, cloud, wireless, IoT/firmware and AI systems, with clear reports and a free re-test.',
    )

    return () => {
      document.title = previousTitle
      if (previousDescription !== null) meta?.setAttribute('content', previousDescription)
    }
  }, [])

  return (
    <div className="svc-page pentest-page" ref={containerRef}>
      <section className="phero">
        <span className="blob b1" />
        <span className="blob b2" />
        <div className="wrap">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <InlineSvg className="ic" {...siteIcons['nav.chevron']} />
              <Link to="/#services">Services</Link>
              <InlineSvg className="ic" {...siteIcons['nav.chevron']} />
              <b>Penetration Testing</b>
            </nav>
            <span className="tag">
              <i /> Penetration Testing Services
            </span>
            <h1>
              Find the Gaps <em>Before</em> Attackers Do
            </h1>
            <p>
              Bluesoft IoT&rsquo;s ethical hackers simulate real-world attacks on your applications, networks, cloud and devices — then show you exactly how to fix what
              they find.
            </p>
            <div className="cta">
              <a href="#services" className="btn btn-a">
                Explore Services <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
              </a>
              <a href="#contact" className="btn btn-o">
                Request a Pentest
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="ribbon">
        <div className="wrap">
          <div className="grid">
            <div className="st">
              <div className="ibox">
                <InlineSvg className="ic" {...shieldCheckIcon} />
              </div>
              <div>
                <b>12</b>
                <span>Testing Services</span>
              </div>
            </div>
            {showCompanyNumbers && (
              <>
            <div className="st">
              <div className="ibox">
                <InlineSvg className="ic" {...peopleIcon} />
              </div>
              <div>
                <b>8+</b>
                <span>Expert Engineers</span>
              </div>
            </div>
            <div className="st">
              <div className="ibox">
                <InlineSvg className="ic" {...siteIcons['ribbon.experience']} />
              </div>
              <div>
                <b>15+</b>
                <span>Years of Experience</span>
              </div>
            </div>
              </>
            )}
            <div className="st">
              <div className="ibox">
                <InlineSvg className="ic" {...refreshIconRef} />
              </div>
              <div>
                <b>1</b>
                <span>Free Re-test Included</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="about">
        <div className="wrap about">
          <div className="rv">
            <span className="eyebrow">About Our Penetration Testing</span>
            <h2 className="title">Ethical Hackers Who Think Like Attackers and Report Like Partners</h2>
            <p>
              Bluesoft IoT Sdn Bhd helps organisations discover their security weaknesses before criminals do. Our penetration testing team simulates real-world attacks
              against your applications, infrastructure, cloud environments and connected devices — safely, legally and with your written authorisation.
            </p>
            <p>
              Because we also design and build AI, IoT, cloud and mobile software every day, we understand how systems are put together, and how they fail. That builder&rsquo;s
              insight lets us find deeper issues and give remediation advice your developers can actually act on.
            </p>
            <ul className="checks">
              {['Manual-led, attacker-minded testing', 'Aligned to OWASP, PTES & NIST', 'Safe, authorised & fully scoped', 'Free re-test after remediation', 'Executive & technical reporting', 'NDA & strict confidentiality'].map(
                (check) => (
                  <li key={check}>
                    <InlineSvg className="ic" {...siteIcons['misc.check']} /> {check}
                  </li>
                ),
              )}
            </ul>
            <Link to="/contact" className="btn btn-a">
              Talk to a Security Expert <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
            </Link>
          </div>
          <div className="abt-img rv">
            <div className="facts">
              <span className="eyebrow">At a Glance</span>
              <div className="row">
                <span>Methodology</span>
                <b>PTES, OWASP & NIST 800-115</b>
              </div>
              <div className="row">
                <span>Scope</span>
                <b>Web, mobile, API, network, cloud, IoT</b>
              </div>
              <div className="row">
                <span>Confidentiality</span>
                <b>NDA on every engagement</b>
              </div>
              <div className="row">
                <span>Re-test</span>
                <b>Included after remediation</b>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec alt" id="services">
        <div className="wrap center">
          <span className="eyebrow">What We Test</span>
          <h2 className="title">Penetration Testing Services Across Your Entire Attack Surface</h2>
          <p className="lead">Twelve specialist assessments — from web apps and APIs to cloud, wireless, firmware and your people — delivered by one accountable team.</p>
          <div className="cards" style={{ textAlign: 'left' }}>
            {services.map((service, index) => (
              <article className="card rv" key={service.title}>
                <span className="num">{String(index + 1).padStart(2, '0')}</span>
                <div className="ibox">
                  <InlineSvg className="ic" {...service.icon} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec band" id="why">
        <div className="wrap">
          <div className="rv">
            <span className="eyebrow">Why Bluesoft</span>
            <h2 className="title">Security Testing That Understands How Software Is Built</h2>
            <p className="lead">We combine offensive-security skills with real engineering experience across AI, IoT, cloud and mobile — so our findings are accurate, relevant and fixable.</p>
            <div className="feats">
              {whyFeats.map((feat) => (
                <div className="f" key={feat.title}>
                  <span className="ibox">
                    <InlineSvg className="ic" {...shieldCheckIcon} />
                  </span>
                  <div>
                    <b>{feat.title}</b>
                    <span>{feat.desc}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="legal-note">
              All testing is performed only on systems you own or are explicitly authorised to test, under a signed scope and rules of engagement.
            </p>
            <Link to="/contact" className="btn btn-a" style={{ marginTop: '1.4rem' }}>
              Start a Pentest <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
            </Link>
          </div>
        </div>
      </section>

      <section className="sec" id="process">
        <div className="wrap center">
          <span className="eyebrow">Our Methodology</span>
          <h2 className="title">A Structured, Transparent Six-Stage Process</h2>
          <p className="lead">Based on PTES, OWASP and NIST SP 800-115, so every engagement is repeatable, safe and easy to audit.</p>
          <div className="steps six">
            {methodology.map((step, index) => (
              <div className="step rv" key={step.title}>
                <div className="n">{String(index + 1).padStart(2, '0')}</div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec alt" id="approach">
        <div className="wrap center">
          <span className="eyebrow">Testing Approaches</span>
          <h2 className="title">Choose the Level of Knowledge That Fits Your Goal</h2>
          <p className="lead">We tailor every engagement to the question you need answered — from &ldquo;what can an outsider see?&rdquo; to &ldquo;how secure is our code?&rdquo;.</p>
          <div className="cards" style={{ textAlign: 'left' }}>
            {approaches.map((approach) => (
              <article className="card rv" key={approach.title}>
                <div className="ibox">
                  <InlineSvg className="ic" {...approach.icon} />
                </div>
                <h3>{approach.title}</h3>
                <p>{approach.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="tech">
        <div className="wrap lbl">
          <span className="eyebrow">Tools We Use</span>
        </div>
        <div className="mq">
          {[...techStack, ...techStack].map((tech, index) => (
            <span key={`${tech}-${index}`}>{tech}</span>
          ))}
        </div>
      </div>

      <section className="sec" id="deliverables">
        <div className="wrap about">
          <div className="rv">
            <span className="eyebrow">What You Receive</span>
            <h2 className="title">Deliverables You Can Act On — and Show Your Auditors</h2>
            <p className="lead">Every engagement ends with evidence-backed documentation written for both leadership and engineers.</p>
            <ul className="checks" style={{ gridTemplateColumns: '1fr' }}>
              {deliverables.map((item) => (
                <li key={item}>
                  <InlineSvg className="ic" {...siteIcons['misc.check']} /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="abt-img rv">
            <div className="facts">
              <span className="eyebrow">Engagement Options</span>
              {engagementOptions.map((option) => (
                <div className="row" key={option.title}>
                  <span>{option.title}</span>
                  <b>{option.desc}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec alt" id="severity">
        <div className="wrap center">
          <span className="eyebrow">Risk Rating</span>
          <h2 className="title">Every Finding Is Rated and Prioritised</h2>
          <p className="lead">
            We use CVSS-based severity combined with business context, so you know exactly what to fix first. Response windows are our recommended guidance and can be
            tailored to your policy.
          </p>
          <div className="sev-table">
            <div className="sev-row sev-head">
              <span>Severity</span>
              <span>CVSS</span>
              <span>What it means</span>
              <span>Suggested response</span>
            </div>
            {severityRows.map((row) => (
              <div className="sev-row" key={row.level}>
                <span className="sev-level">
                  <i style={{ background: row.color }} /> {row.level}
                </span>
                <span>{row.cvss}</span>
                <span>{row.meaning}</span>
                <span>{row.response}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="standards">
        <div className="wrap center">
          <span className="eyebrow">Standards & Compliance</span>
          <h2 className="title">Aligned With the Frameworks That Matter</h2>
          <p className="lead">Our methods and reports map to leading security standards and regulatory requirements, helping you meet audit and customer expectations.</p>
          <div className="std">
            {standards.map((standard) => (
              <span key={standard}>
                <InlineSvg className="ic" {...siteIcons['ribbon.satisfaction']} /> {standard}
              </span>
            ))}
          </div>
          <p className="note">Alignment refers to the testing methodology and report mapping. It does not by itself constitute certification or compliance of your organisation.</p>
        </div>
      </section>

      <section className="sec alt" id="industries">
        <div className="wrap center">
          <span className="eyebrow">Industries We Protect</span>
          <h2 className="title">Security Testing Tailored to Your Sector</h2>
          <p className="lead">Each industry has its own threats, regulations and technology. We adapt scope and reporting accordingly.</p>
          <div className="cards" style={{ textAlign: 'left' }}>
            {industries.map((industry) => (
              <article className="card rv" key={industry.title}>
                <div className="ibox">
                  <InlineSvg className="ic" {...industry.icon} />
                </div>
                <h3>{industry.title}</h3>
                <p>{industry.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="faq">
        <div className="wrap center">
          <span className="eyebrow">FAQ</span>
          <h2 className="title">Penetration Testing Questions, Answered</h2>
          <p className="lead">Everything you need to know before your first engagement.</p>
          <div className="faq">
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-s" id="contact">
        <div className="wrap">
          <div className="cta-box">
            <div>
              <h3>Ready to find your weak spots before attackers do? Let&rsquo;s scope your penetration test.</h3>
              <p>Tell us what you want to protect — we will reply within one business day with a tailored proposal.</p>
            </div>
            <a href={`${emailHref}?subject=Penetration%20Testing%20Enquiry`} className="btn">
              Request a Pentest <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

const refreshIconRef = {
  viewBox: '0 0 24 24',
  icon: '<polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>',
}
