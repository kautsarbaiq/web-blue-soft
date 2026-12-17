import type { ServiceData } from '../types/service.types'

const chartIcon = { viewBox: '0 0 24 24', icon: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>' }
const targetRingIcon = { viewBox: '0 0 24 24', icon: '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>' }
const peopleIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>',
}
const rocketIcon = { viewBox: '0 0 24 24', icon: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline>' }
const layersIcon = {
  viewBox: '0 0 24 24',
  icon: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
}
const docIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>',
}
const dbIcon = {
  viewBox: '0 0 24 24',
  icon: '<ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>',
}

export const dataAnalytics: ServiceData = {
  slug: 'data-analytics',
  metaTitle: 'Data & Analytics Services — BLUESOFT IOT SDN BHD',
  metaDescription: 'Business intelligence, dashboards and advanced analytics by BLUESOFT IOT SDN BHD, Malaysia.',
  heroTag: 'Data & Analytics',
  heroTitlePrefix: 'Insight from ',
  heroTitleEm: 'Every Data Point',
  heroLede: 'Business intelligence, dashboards and advanced analytics that put trusted numbers in front of decision-makers — in real time and in plain language.',
  stats: [
    { to: 1, label: 'Single source of truth' },
    { to: 360, suffix: '°', label: 'View of your business' },
    { to: 4, suffix: '-stage', label: 'Delivery method' },
    { to: 100, suffix: '%', label: 'Self-serve for your team' },
  ],
  overviewEyebrow: 'Overview',
  overviewTitle: 'From scattered reports to decisions you can trust',
  overviewParagraphs: [
    'When every team keeps its own spreadsheet, nobody agrees on the numbers. We bring your data together, define the metrics that matter and build dashboards and reports that everyone trusts.',
    'Beyond looking back, we add forecasting and segmentation so leaders can see what is likely to happen next — and act earlier.',
  ],
  overviewChecks: ['KPI definition', 'Interactive dashboards', 'Self-serve BI', 'Scheduled reporting', 'Forecasting', 'Embedded analytics'],
  factsEyebrow: 'At a Glance',
  factsRows: [
    { label: 'Tools', value: 'Power BI, Tableau, Metabase, custom' },
    { label: 'Sources', value: 'ERP, CRM, IoT, spreadsheets, APIs' },
    { label: 'Refresh', value: 'Scheduled or real time' },
    { label: 'Access', value: 'Role-based, mobile-friendly' },
  ],
  offerEyebrow: 'What We Offer',
  offerTitle: 'Data & Analytics Capabilities',
  offerLead: 'Specialist teams and proven delivery practices, covering everything from the first workshop to long-term evolution.',
  offerCards: [
    { icon: chartIcon, title: 'Business Intelligence Dashboards', desc: 'Interactive executive and operational dashboards tailored to each team’s decisions.' },
    { icon: targetRingIcon, title: 'KPI & Metrics Design', desc: 'Agree definitions once, so finance, sales and operations all read the same numbers.' },
    { icon: peopleIcon, title: 'Self-Service Analytics', desc: 'Governed data models that let non-technical users explore and answer their own questions.' },
    { icon: rocketIcon, title: 'Predictive & Advanced Analytics', desc: 'Forecasts, segmentation and what-if models built on your historical data.' },
    { icon: layersIcon, title: 'Embedded Analytics', desc: 'White-labelled charts and reports inside your product or customer portal.' },
    { icon: docIcon, title: 'Reporting Automation', desc: 'Replace manual monthly reporting with scheduled, accurate, auto-delivered reports.' },
  ],
  whyEyebrow: 'Why Bluesoft',
  whyTitle: 'Analytics People Actually Use',
  whyLead: 'A dashboard is only valuable if it changes decisions. We design around the questions your teams ask every day.',
  whyFeats: [
    { icon: targetRingIcon, title: 'Decision-focused', desc: 'Every chart earns its place by answering a real business question.' },
    { icon: dbIcon, title: 'Trusted data', desc: 'Quality checks and clear lineage so you can rely on every figure.' },
    { icon: peopleIcon, title: 'Adoption support', desc: 'Training and documentation so teams use the insights confidently.' },
  ],
  techStack: ['Power BI', 'Tableau', 'Metabase', 'Looker Studio', 'Apache Superset', 'SQL', 'Python', 'dbt', 'BigQuery', 'Snowflake', 'PostgreSQL', 'Excel / Sheets', 'REST APIs', 'D3.js'],
  processTitle: 'How We Deliver Data & Analytics',
  processSteps: [
    { title: 'Discover', desc: 'Identify decisions, stakeholders and the metrics that matter.' },
    { title: 'Model', desc: 'Connect sources and build a clean, governed data model.' },
    { title: 'Visualise', desc: 'Design dashboards and reports with your teams, iteratively.' },
    { title: 'Enable', desc: 'Train users, automate refresh and keep improving with feedback.' },
  ],
  faqEyebrow: 'FAQ',
  faqTitle: 'Frequently Asked Questions',
  faqLead: 'Quick answers to what teams ask us most about Data & Analytics.',
  faqs: [
    { q: 'Which BI tools do you work with?', a: 'We work with Power BI, Tableau, Metabase, Looker Studio and open-source options, and recommend one based on your budget, users and existing stack.' },
    { q: 'Can you combine data from several systems?', a: 'Yes. We connect ERP, CRM, spreadsheets, databases and IoT sources into one governed model that powers every dashboard.' },
    { q: 'Can dashboards update in real time?', a: 'Where the source and use case justify it, yes. Otherwise we schedule refreshes at the frequency your team actually needs.' },
    { q: 'Do you provide training?', a: 'We train your team on both consuming dashboards and creating new reports, with documentation for future reference.' },
  ],
  relatedSlugs: ['data-engineering', 'ai-machine-learning', 'custom-software'],
}
