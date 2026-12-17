import type { ServiceData } from '../types/service.types'

const codeIcon = { viewBox: '0 0 24 24', icon: '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>' }
const layersIcon = {
  viewBox: '0 0 24 24',
  icon: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
}
const linkIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>',
}
const refreshIcon = {
  viewBox: '0 0 24 24',
  icon: '<polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>',
}
const cubeIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>',
}
const shieldCheckIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline>',
}
const peopleIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>',
}

export const customSoftware: ServiceData = {
  slug: 'custom-software',
  metaTitle: 'Custom Software Development — BLUESOFT IOT SDN BHD',
  metaDescription: 'Custom software development in Malaysia: bespoke web platforms, enterprise systems and APIs by BLUESOFT IOT SDN BHD.',
  heroTag: 'Custom Software Development',
  heroTitlePrefix: 'Software Built Around ',
  heroTitleEm: 'How You Work',
  heroLede:
    'Web platforms, internal tools and enterprise systems engineered from scratch for your workflows — clean architecture, honest estimates and code you fully own.',
  stats: [
    { to: 2, suffix: '-wk', label: 'Sprint demos, every cycle' },
    { to: 100, suffix: '%', label: 'Source-code ownership' },
    { to: 4, suffix: '-stage', label: 'Delivery method' },
    { to: 1, suffix: '-day', label: 'Enquiry response time' },
  ],
  overviewEyebrow: 'Overview',
  overviewTitle: 'Tailor-made software, engineered for the long run',
  overviewParagraphs: [
    'Off-the-shelf tools rarely fit the way your business really runs. We design and build custom web applications, internal platforms and enterprise systems that match your processes — instead of forcing your team to adapt to someone else’s.',
    'Every project starts with architecture and a clear delivery plan, so you see working software early, costs stay predictable and the codebase remains easy to extend long after launch.',
  ],
  overviewChecks: ['Web & enterprise apps', 'API & integration layer', 'Role-based security', 'Cloud-native architecture', 'Automated testing', 'Documentation handover'],
  factsEyebrow: 'At a Glance',
  factsRows: [
    { label: 'Typical engagement', value: 'Fixed scope or dedicated team' },
    { label: 'Delivery cadence', value: '2-week sprints with demos' },
    { label: 'Architecture', value: 'Modular, API-first' },
    { label: 'Handover', value: 'Full code & documentation' },
  ],
  offerEyebrow: 'What We Offer',
  offerTitle: 'Custom Software Capabilities',
  offerLead: 'Specialist teams and proven delivery practices, covering everything from the first workshop to long-term evolution.',
  offerCards: [
    { icon: codeIcon, title: 'Web Application Development', desc: 'Responsive, high-performance web apps and portals with modern front-end frameworks and robust back-ends.' },
    { icon: layersIcon, title: 'Enterprise Systems', desc: 'Workflow, approval and back-office platforms that replace spreadsheets and disconnected tools.' },
    { icon: linkIcon, title: 'API & System Integration', desc: 'Secure REST and event-driven APIs that connect your ERP, CRM, payment and third-party services.' },
    { icon: refreshIcon, title: 'Legacy Modernisation', desc: 'Re-platform ageing applications to maintainable, cloud-ready architecture without disrupting operations.' },
    { icon: cubeIcon, title: 'SaaS Product Engineering', desc: 'Multi-tenant platforms with subscription billing, admin consoles and scalable infrastructure.' },
    { icon: shieldCheckIcon, title: 'Quality Engineering', desc: 'Automated test suites, code review and security checks built into every release.' },
  ],
  whyEyebrow: 'Why Bluesoft',
  whyTitle: 'A Delivery Partner, Not Just a Dev Shop',
  whyLead: 'We pair senior engineers with product thinking, so what we ship is maintainable, secure and genuinely useful to the people using it.',
  whyFeats: [
    { icon: layersIcon, title: 'Clean architecture', desc: 'Modular code that is easy to test, extend and hand over.' },
    { icon: peopleIcon, title: 'Transparent collaboration', desc: 'Shared backlog, demos every two weeks and no surprises.' },
    { icon: shieldCheckIcon, title: 'Secure by default', desc: 'Authentication, access control and audits designed in from day one.' },
  ],
  techStack: ['React', 'Next.js', 'Vue', 'Node.js', 'TypeScript', 'Python', 'Django', 'Laravel', 'Java / Spring', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'REST & GraphQL'],
  processTitle: 'How We Deliver Custom Software',
  processSteps: [
    { title: 'Discover', desc: 'Workshops to map users, workflows, constraints and success measures.' },
    { title: 'Architect', desc: 'System design, data model and clickable prototypes validated early.' },
    { title: 'Build', desc: 'Agile sprints with automated testing and a working demo every two weeks.' },
    { title: 'Launch & Evolve', desc: 'Controlled release, monitoring and a roadmap for what comes next.' },
  ],
  faqEyebrow: 'FAQ',
  faqTitle: 'Frequently Asked Questions',
  faqLead: 'Quick answers to what teams ask us most about Custom Software.',
  faqs: [
    {
      q: 'How long does a custom software project take?',
      a: 'It depends on scope. Focused internal tools often reach a first release in 8–12 weeks, while larger platforms are delivered in phases so you start getting value early. We give a phased estimate after discovery.',
    },
    {
      q: 'Do we own the source code?',
      a: 'Yes. On completion you receive the full source code, documentation and deployment scripts. Nothing is locked inside a proprietary platform.',
    },
    {
      q: 'Can you take over or extend an existing system?',
      a: 'Absolutely. We start with a technical review of the current code and infrastructure, then agree whether to extend, refactor or progressively replace it.',
    },
    {
      q: 'What happens after launch?',
      a: 'We can continue as your engineering partner under a support retainer — handling fixes, enhancements, monitoring and upgrades — or hand over to your in-house team.',
    },
  ],
  relatedSlugs: ['mobile-apps', 'cloud-devops', 'data-engineering'],
}
