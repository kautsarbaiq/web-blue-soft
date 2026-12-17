import type { ServiceData } from '../types/service.types'

const cloudIcon = { viewBox: '0 0 24 24', icon: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>' }
const pipelineIcon = {
  viewBox: '0 0 24 24',
  icon: '<line x1="6" y1="3" x2="6" y2="15"></line><circle cx="18" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><path d="M18 9a9 9 0 0 1-9 9"></path>',
}
const codeIcon = { viewBox: '0 0 24 24', icon: '<polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line>' }
const cubeIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M16.5 9.4l-9-5.19"></path><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>',
}
const anomalyIcon = { viewBox: '0 0 24 24', icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>' }
const shieldCheckIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline>',
}
const boltIcon = { viewBox: '0 0 24 24', icon: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>' }
const rocketIcon = { viewBox: '0 0 24 24', icon: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline>' }

export const cloudDevops: ServiceData = {
  slug: 'cloud-devops',
  metaTitle: 'Cloud & DevOps Services — BLUESOFT IOT SDN BHD',
  metaDescription: 'Cloud migration, DevOps, CI/CD, Kubernetes and infrastructure-as-code services by BLUESOFT IOT SDN BHD.',
  heroTag: 'Cloud & DevOps',
  heroTitlePrefix: 'Ship Faster on ',
  heroTitleEm: 'Infrastructure That Scales',
  heroLede:
    'Cloud migration, CI/CD automation and infrastructure as code — so your teams release confidently, your systems stay available and your cloud bill stays under control.',
  stats: [
    { to: 99, suffix: '.9%', label: 'Availability targets' },
    { to: 3, label: 'Major clouds supported' },
    { to: 100, suffix: '%', label: 'Infrastructure as code' },
    { to: 4, suffix: '-stage', label: 'Delivery method' },
  ],
  overviewEyebrow: 'Overview',
  overviewTitle: 'Reliable releases, resilient systems, predictable costs',
  overviewParagraphs: [
    'Modern software needs modern delivery. We help you move to the cloud with a clear plan, automate build, test and deployment pipelines, and describe your infrastructure as code so environments are repeatable and auditable.',
    'Built-in observability and cost governance mean you know how your systems behave — and what they cost — at all times.',
  ],
  overviewChecks: ['Cloud migration', 'CI/CD pipelines', 'Infrastructure as code', 'Kubernetes & containers', 'Monitoring & logging', 'Cost optimisation'],
  factsEyebrow: 'At a Glance',
  factsRows: [
    { label: 'Clouds', value: 'AWS, Azure, Google Cloud' },
    { label: 'Delivery', value: 'Automated CI/CD, blue-green' },
    { label: 'Infrastructure', value: 'Terraform, Kubernetes' },
    { label: 'Governance', value: 'Security & cost controls' },
  ],
  offerEyebrow: 'What We Offer',
  offerTitle: 'Cloud & DevOps Capabilities',
  offerLead: 'Specialist teams and proven delivery practices, covering everything from the first workshop to long-term evolution.',
  offerCards: [
    { icon: cloudIcon, title: 'Cloud Migration', desc: 'Assess, plan and move workloads to the cloud with minimal downtime and clear rollback paths.' },
    { icon: pipelineIcon, title: 'CI/CD Automation', desc: 'Pipelines that build, test, scan and deploy every change automatically and consistently.' },
    { icon: codeIcon, title: 'Infrastructure as Code', desc: 'Version-controlled, repeatable environments using Terraform and cloud-native tooling.' },
    { icon: cubeIcon, title: 'Containers & Kubernetes', desc: 'Docker and Kubernetes platforms that scale on demand and recover automatically.' },
    { icon: anomalyIcon, title: 'Observability & Reliability', desc: 'Metrics, logs, traces and alerts, with SLOs that match what users experience.' },
    { icon: shieldCheckIcon, title: 'Cloud Security & FinOps', desc: 'Hardened configurations, least-privilege access and spend visibility to cut waste.' },
  ],
  whyEyebrow: 'Why Bluesoft',
  whyTitle: 'DevOps That Developers Actually Like',
  whyLead: 'We reduce friction for your engineers while raising reliability — automating the repetitive so teams can focus on building product.',
  whyFeats: [
    { icon: boltIcon, title: 'Faster feedback', desc: 'Automated pipelines catch problems in minutes instead of days.' },
    { icon: shieldCheckIcon, title: 'Secure pipelines', desc: 'Vulnerability scanning, secrets management and compliance checks built in.' },
    { icon: rocketIcon, title: 'Cost-aware', desc: 'Right-sizing and budget alerts that keep cloud spend predictable.' },
  ],
  techStack: ['AWS', 'Azure', 'Google Cloud', 'Terraform', 'Kubernetes', 'Docker', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'ArgoCD', 'Prometheus', 'Grafana', 'ELK / Loki', 'Ansible'],
  processTitle: 'How We Deliver Cloud & DevOps',
  processSteps: [
    { title: 'Assess', desc: 'Review architecture, workloads, risks and cost baseline.' },
    { title: 'Design', desc: 'Target architecture, landing zone and migration plan.' },
    { title: 'Automate & Migrate', desc: 'Build pipelines, codify infrastructure and move workloads in waves.' },
    { title: 'Operate & Optimise', desc: 'Monitor, secure and tune for performance and cost.' },
  ],
  faqEyebrow: 'FAQ',
  faqTitle: 'Frequently Asked Questions',
  faqLead: 'Quick answers to what teams ask us most about Cloud & DevOps.',
  faqs: [
    {
      q: 'How do you minimise downtime during migration?',
      a: 'We migrate in waves, rehearse cut-overs, keep rollback plans ready and use techniques like blue-green deployment so users see little or no interruption.',
    },
    { q: 'Can you work with our existing cloud account?', a: 'Yes. We can review, harden and improve what you already run, or build a new landing zone from scratch.' },
    { q: 'Do you support multi-cloud or hybrid setups?', a: 'Yes. We design for the cloud mix that suits your needs and avoid unnecessary lock-in with portable tooling.' },
    { q: 'How do you control cloud costs?', a: 'We tag and track resources, right-size workloads, automate shutdown of idle environments and set budget alerts.' },
  ],
  relatedSlugs: ['managed-support', 'custom-software', 'data-engineering'],
}
