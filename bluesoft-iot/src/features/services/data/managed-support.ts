import type { ServiceData } from '../types/service.types'

const anomalyIcon = { viewBox: '0 0 24 24', icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>' }
const alertIcon = { viewBox: '0 0 24 24', icon: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path>' }
const wrenchIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>',
}
const shieldCheckIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline>',
}
const rocketIcon = { viewBox: '0 0 24 24', icon: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline>' }
const headsetIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>',
}
const clockIcon = { viewBox: '0 0 24 24', icon: '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>' }
const peopleIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>',
}
const docIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>',
}

export const managedSupport: ServiceData = {
  slug: 'managed-support',
  metaTitle: 'Managed Support Services — BLUESOFT IOT SDN BHD',
  metaDescription: 'Managed support and maintenance: 24/7 monitoring, incident response and application support by BLUESOFT IOT SDN BHD.',
  heroTag: 'Managed Support',
  heroTitlePrefix: 'Always-On Care for ',
  heroTitleEm: 'Your Critical Systems',
  heroLede:
    '24/7 monitoring, proactive maintenance and responsive engineers who keep your applications, cloud and devices healthy — so your team can focus on the business.',
  stats: [
    { to: 24, suffix: '/7', label: 'Monitoring coverage' },
    { to: 1, suffix: 'h', label: 'Target first response (critical)' },
    { to: 99, suffix: '.9%', label: 'Availability focus' },
    { to: 1, label: 'Named service manager' },
  ],
  overviewEyebrow: 'Overview',
  overviewTitle: 'Peace of mind after go-live',
  overviewParagraphs: [
    'Launching is only the beginning. Our managed support teams watch over your applications, infrastructure and IoT fleets, resolve incidents quickly and keep everything patched, secure and performing.',
    'Choose a support plan sized to your risk and budget, with clear service levels, transparent reporting and engineers who already know your systems.',
  ],
  overviewChecks: ['24/7 monitoring', 'Incident response', 'Patching & upgrades', 'Backup & recovery', 'Security updates', 'Monthly reporting'],
  factsEyebrow: 'At a Glance',
  factsRows: [
    { label: 'Coverage', value: 'Business hours to 24/7' },
    { label: 'Response', value: 'Severity-based SLAs' },
    { label: 'Scope', value: 'Apps, cloud, data & devices' },
    { label: 'Reporting', value: 'Monthly service reviews' },
  ],
  offerEyebrow: 'What We Offer',
  offerTitle: 'Managed Support Capabilities',
  offerLead: 'Specialist teams and proven delivery practices, covering everything from the first workshop to long-term evolution.',
  offerCards: [
    { icon: anomalyIcon, title: '24/7 Monitoring & Alerting', desc: 'Continuous health checks across applications, servers, databases and devices.' },
    { icon: alertIcon, title: 'Incident Management', desc: 'Triage, resolution and root-cause analysis with clear communication throughout.' },
    { icon: wrenchIcon, title: 'Application Maintenance', desc: 'Bug fixes, minor enhancements and dependency updates delivered on a predictable cadence.' },
    { icon: shieldCheckIcon, title: 'Security Patching & Backups', desc: 'Regular patching, vulnerability fixes and tested backup and recovery procedures.' },
    { icon: rocketIcon, title: 'Performance & Capacity Tuning', desc: 'Proactive optimisation before growth turns into slowdowns.' },
    { icon: headsetIcon, title: 'Helpdesk & User Support', desc: 'A responsive support desk for your team and, where needed, your end users.' },
  ],
  whyEyebrow: 'Why Bluesoft',
  whyTitle: 'A Support Partner Who Knows Your Stack',
  whyLead: 'Because the same engineers who build and understand your systems support them, issues are resolved faster and root causes actually get fixed.',
  whyFeats: [
    { icon: clockIcon, title: 'Clear SLAs', desc: 'Defined response and resolution targets by severity.' },
    { icon: peopleIcon, title: 'Named team', desc: 'A dedicated service manager and engineers who know your platform.' },
    { icon: docIcon, title: 'Transparent reporting', desc: 'Monthly reviews of incidents, trends and recommendations.' },
  ],
  techStack: ['Prometheus', 'Grafana', 'Datadog', 'Zabbix', 'PagerDuty', 'ELK / Loki', 'Sentry', 'Uptime monitoring', 'Jira Service Management', 'Ansible', 'Backup & DR', 'SIEM tools', 'Slack / Teams alerts', 'Runbooks'],
  processTitle: 'How We Deliver Managed Support',
  processSteps: [
    { title: 'Onboard', desc: 'Document architecture, access, runbooks and agree service levels.' },
    { title: 'Monitor', desc: 'Deploy monitoring and alerting across the agreed scope.' },
    { title: 'Respond & Maintain', desc: 'Resolve incidents, patch and enhance on a regular cadence.' },
    { title: 'Review & Improve', desc: 'Monthly reviews to reduce incidents and improve resilience.' },
  ],
  faqEyebrow: 'FAQ',
  faqTitle: 'Frequently Asked Questions',
  faqLead: 'Quick answers to what teams ask us most about Managed Support.',
  faqs: [
    { q: 'What can be covered under a support plan?', a: 'Web and mobile applications, cloud infrastructure, databases, integrations, Odoo ERP and IoT platforms — scoped to your environment.' },
    { q: 'Do you support systems you did not build?', a: 'Yes. After a short onboarding and technical review, we can support third-party or legacy systems too.' },
    { q: 'How are service levels defined?', a: 'We agree response and resolution targets by severity during onboarding, with business-hours or 24/7 options.' },
    { q: 'Can we scale the plan up or down?', a: 'Yes. Plans are reviewed regularly so coverage can match the stage and criticality of your systems.' },
  ],
  relatedSlugs: ['cloud-devops', 'custom-software', 'iot-platforms'],
}
