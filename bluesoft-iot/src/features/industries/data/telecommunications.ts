import type { IndustryData } from '../types/industry.types'

const signalIcon = {
  viewBox: '0 0 24 24',
  icon: '<circle cx="12" cy="12" r="2"></circle><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"></path>',
}
const creditCardIcon = { viewBox: '0 0 24 24', icon: '<rect x="1" y="4" width="22" height="16" rx="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line>' }
const crmPeopleIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>',
}
const phoneIcon = { viewBox: '0 0 24 24', icon: '<rect x="5" y="2" width="14" height="20" rx="2"></rect><path d="M12 18h.01"></path>' }
const pulseIcon = { viewBox: '0 0 24 24', icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>' }
const bellIcon = { viewBox: '0 0 24 24', icon: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path>' }
const reportsIcon = {
  viewBox: '0 0 24 24',
  icon: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>',
}
const boltIcon = { viewBox: '0 0 24 24', icon: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>' }
const shieldCheckIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline>',
}

export const telecommunications: IndustryData = {
  slug: 'telecommunications',
  metaTitle: 'Telecommunications Software Development | BLUESOFT IOT SDN BHD',
  metaDescription:
    'Billing, OSS / BSS, self-care portals and network monitoring tools that help telecom operators and ISPs manage subscribers, services and infrastructure at scale.',
  heroIcon: signalIcon,
  heroTag: 'Telecommunications Software',
  heroTitlePrefix: 'Software for Carriers, ISPs & ',
  heroTitleEm: 'Connected Networks',
  heroLede:
    'Billing, OSS / BSS, self-care portals and network monitoring tools that help telecom operators and ISPs manage subscribers, services and infrastructure at scale.',
  stats: [
    { to: 25, suffix: '+', label: 'Projects Delivered' },
    { to: 8, suffix: '+', label: 'Expert Engineers' },
    { to: 15, suffix: '+', label: 'Years of Experience' },
    { to: 9, suffix: '/10', label: 'Client Satisfaction' },
  ],
  overviewEyebrow: 'Telecommunications Software',
  overviewTitle: 'Operational Software for a Network-Driven Business',
  overviewParagraphs: [
    'Telecom operators and ISPs depend on accurate billing, fast provisioning and constant network visibility. Bluesoft IoT builds the platforms that sit between your network and your customers.',
    'From MVNO portals to fibre-ISP provisioning tools, we design systems that handle large subscriber bases, high event volumes and strict uptime expectations.',
  ],
  overviewChecks: ['Usage-based & subscription billing', 'OSS / BSS integration', 'Network monitoring dashboards', 'Customer self-care apps'],
  modulesTitle: 'Telecom Solutions We Build',
  modulesLead: 'Modular systems for operators, MVNOs and internet service providers.',
  modules: [
    { icon: creditCardIcon, title: 'Billing & Rating Engine', desc: 'Prepaid, postpaid, usage and bundle billing with flexible tariff rules.' },
    { icon: crmPeopleIcon, title: 'Subscriber & Order Management', desc: 'Onboarding, plan changes, number management and service activation.' },
    { icon: phoneIcon, title: 'Self-care Portal & App', desc: 'Balance, top-ups, usage tracking, invoices and support in one app.' },
    { icon: pulseIcon, title: 'Network Monitoring (NMS)', desc: 'Device health, alarms, SLA tracking and topology views.' },
    { icon: bellIcon, title: 'Ticketing & Field Service', desc: 'Fault management, technician dispatch and customer notifications.' },
    { icon: reportsIcon, title: 'Churn & Revenue Analytics', desc: 'Predict churn, analyse ARPU and optimise plans with data science.' },
  ],
  whyTitle: 'Built for Scale and Always-On Operations',
  whyLead: 'Telecom workloads are relentless. Our architectures are designed for volume and resilience.',
  whyFeats: [
    { icon: boltIcon, title: 'High-volume processing', desc: 'Streaming pipelines that handle large event and CDR volumes.' },
    { icon: signalIcon, title: 'Network-aware engineering', desc: 'Experience integrating with network elements and IoT connectivity.' },
    { icon: shieldCheckIcon, title: 'Secure & compliant', desc: 'Strong access control and data protection for subscriber data.' },
  ],
  processTitle: 'From Idea to Launch — Telecommunications',
  processSteps: [
    { title: 'Discover', desc: 'Review products, network stack and OSS / BSS landscape.' },
    { title: 'Design', desc: 'Design architecture, data flows and integration plan.' },
    { title: 'Develop', desc: 'Build and load-test against realistic traffic volumes.' },
    { title: 'Deliver & Support', desc: 'Phased cut-over, monitoring and round-the-clock support.' },
  ],
  techStack: ['Java', 'Python', 'Kafka', 'Spark', 'PostgreSQL', 'Redis', 'React', 'Grafana', 'Kubernetes', 'AWS', 'Docker'],
  useCasesTitle: 'Real-World Telecommunications Use Cases',
  useCases: [
    { icon: creditCardIcon, tag: 'MVNO', title: 'Subscriber portal with top-ups and plans' },
    { icon: crmPeopleIcon, tag: 'ISP', title: 'Provisioning and billing for fibre customers' },
    { icon: phoneIcon, tag: 'IoT Connectivity', title: 'SIM and device management console' },
    { icon: pulseIcon, tag: 'Operators', title: 'Network operations dashboard' },
  ],
  faqs: [
    {
      q: 'Can you build a billing system for an MVNO or ISP?',
      a: 'Yes — we design rating, invoicing and payment collection around your tariff structure and integrate with your network or wholesale partner.',
    },
    { q: 'Do you work with IoT connectivity management?', a: 'Yes. Managing SIMs, devices and data usage across IoT fleets is a natural fit for our team.' },
    { q: 'Can systems handle large volumes?', a: 'We use streaming, partitioned databases and horizontal scaling to handle high event volumes reliably.' },
  ],
  relatedSlugs: ['ai-agent-tools', 'crm', 'energy-utilities'],
}
