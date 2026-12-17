import type { IndustryData } from '../types/industry.types'

const peopleIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>',
}
const phoneIcon = { viewBox: '0 0 24 24', icon: '<rect x="5" y="2" width="14" height="20" rx="2"></rect><path d="M12 18h.01"></path>' }
const shieldCheckIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline>',
}
const fileTextIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>',
}

export const bankingInsurance: IndustryData = {
  slug: 'banking-insurance',
  metaTitle: 'Banking & Insurance Software Development | BLUESOFT IOT SDN BHD',
  metaDescription:
    'We build secure, compliant and customer-friendly software for banks, fintechs and insurance providers — from digital onboarding and core integrations to claims automation and fraud analytics.',
  heroIcon: { viewBox: '0 0 24 24', icon: '<path d="M3 21h18M5 21V10m4 11V10m6 11V10m4 11V10M2 10l10-7 10 7z"></path>' },
  heroTag: 'Banking & Insurance Software',
  heroTitlePrefix: 'Secure Digital Platforms for ',
  heroTitleEm: 'Banks & Insurers',
  heroLede:
    'We build secure, compliant and customer-friendly software for banks, fintechs and insurance providers — from digital onboarding and core integrations to claims automation and fraud analytics.',
  stats: [
    { to: 25, suffix: '+', label: 'Projects Delivered' },
    { to: 8, suffix: '+', label: 'Expert Engineers' },
    { to: 15, suffix: '+', label: 'Years of Experience' },
    { to: 9, suffix: '/10', label: 'Client Satisfaction' },
  ],
  overviewEyebrow: 'Banking & Insurance Software',
  overviewTitle: 'Modern Financial Software Without the Legacy Headaches',
  overviewParagraphs: [
    'Financial institutions need to innovate quickly while protecting customer data and meeting strict regulatory expectations. Bluesoft IoT designs digital banking and insurance platforms that wrap around your existing core systems through secure APIs.',
    'Our engineers apply security-by-design, full audit trails and role-based controls from the first sprint, so your teams can launch new customer journeys with confidence.',
  ],
  overviewChecks: [
    'Core banking API integration',
    'Audit trails & role-based access',
    'Encryption in transit and at rest',
    'Scalable, high-availability design',
  ],
  modulesTitle: 'Banking & Insurance Solutions We Build',
  modulesLead: 'Modular capabilities that can be delivered individually or combined into a complete digital financial platform.',
  modules: [
    { icon: peopleIcon, title: 'Digital Onboarding & eKYC', desc: 'Document capture, identity verification, liveness checks and risk scoring that cut account-opening time.' },
    { icon: phoneIcon, title: 'Mobile & Internet Banking', desc: 'Secure customer apps for payments, transfers, statements, cards and self-service.' },
    { icon: shieldCheckIcon, title: 'Fraud Detection & AML', desc: 'Rules and machine-learning models that flag suspicious transactions and support compliance reviews.' },
    { icon: fileTextIcon, title: 'Claims & Policy Management', desc: 'End-to-end policy administration, claims intake, adjudication workflows and settlement tracking.' },
    {
      icon: { viewBox: '0 0 24 24', icon: '<rect x="1" y="4" width="22" height="16" rx="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line>' },
      title: 'Loan Origination & Credit Scoring',
      desc: 'Configurable application workflows, document collection, scoring models and approval routing.',
    },
    {
      icon: { viewBox: '0 0 24 24', icon: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>' },
      title: 'Regulatory Reporting & Analytics',
      desc: 'Automated reports, dashboards and data pipelines for finance, risk and compliance teams.',
    },
  ],
  whyTitle: 'Built for Trust, Compliance and Scale',
  whyLead: 'Financial software must be dependable above all. We engineer for security, traceability and performance under load.',
  whyFeats: [
    {
      icon: { viewBox: '0 0 24 24', icon: '<rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>' },
      title: 'Security first',
      desc: 'Threat modelling, penetration testing and secure coding practices throughout delivery.',
    },
    {
      icon: {
        viewBox: '0 0 24 24',
        icon: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
      },
      title: 'Integrates with your core',
      desc: 'API layers and middleware that connect to legacy cores, payment rails and third parties.',
    },
    {
      icon: { viewBox: '0 0 24 24', icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>' },
      title: 'Always-on reliability',
      desc: 'Resilient architecture with monitoring, failover and tested recovery procedures.',
    },
  ],
  processTitle: 'From Idea to Launch — Banking & Insurance',
  processSteps: [
    { title: 'Discover', desc: 'Review products, regulatory needs, risks and the systems we must integrate with.' },
    { title: 'Design', desc: 'Design secure architecture, customer journeys and approval workflows before development.' },
    { title: 'Develop', desc: 'Build in short sprints with automated testing, security scans and regular demos.' },
    { title: 'Deliver & Support', desc: 'Phased go-live, monitoring, and continuous improvement after launch.' },
  ],
  techStack: ['Java', '.NET Core', 'Spring Boot', 'React', 'Flutter', 'PostgreSQL', 'Kafka', 'Kubernetes', 'OAuth 2.0', 'AWS', 'Azure'],
  useCasesTitle: 'Real-World Banking & Insurance Use Cases',
  useCases: [
    { icon: peopleIcon, tag: 'Retail Banking', title: 'Mobile banking app with biometric login and instant transfers' },
    { icon: phoneIcon, tag: 'Insurance', title: 'Claims portal with photo capture and automated triage' },
    { icon: shieldCheckIcon, tag: 'Lending', title: 'Digital loan origination with document OCR' },
    { icon: fileTextIcon, tag: 'Compliance', title: 'Transaction monitoring dashboard for AML teams' },
  ],
  faqs: [
    {
      q: 'Can you integrate with our existing core banking or policy system?',
      a: 'Yes. We build secure API and integration layers around existing core systems, so you can add digital channels without a risky full replacement.',
    },
    {
      q: 'How do you handle security and compliance?',
      a: 'We apply security-by-design: encryption, access control, audit logging, secure code review and security testing. We work with your compliance team to map requirements to controls.',
    },
    {
      q: 'Do you build both customer-facing and back-office tools?',
      a: 'Yes. We deliver customer apps and portals as well as the internal consoles that operations, risk and compliance teams use every day.',
    },
  ],
  relatedSlugs: ['ecommerce', 'pos-systems', 'crm'],
}
