import type { IndustryData } from '../types/industry.types'

const targetIcon = { viewBox: '0 0 24 24', icon: '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>' }
const phoneIcon = { viewBox: '0 0 24 24', icon: '<rect x="5" y="2" width="14" height="20" rx="2"></rect><path d="M12 18h.01"></path>' }
const tagIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line>',
}
const fileTextIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>',
}
const mapPinIcon = { viewBox: '0 0 24 24', icon: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>' }
const reportsIcon = {
  viewBox: '0 0 24 24',
  icon: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>',
}
const boltIcon = { viewBox: '0 0 24 24', icon: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>' }
const layersIcon = {
  viewBox: '0 0 24 24',
  icon: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
}
const crmPeopleIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>',
}

export const salesApplications: IndustryData = {
  slug: 'sales-applications',
  metaTitle: 'Sales Applications Software Development | BLUESOFT IOT SDN BHD',
  metaDescription:
    "Field-sales apps, order-taking tools, quotation builders and sales-performance dashboards that put product, pricing and customer data in your team's hands wherever they are.",
  heroIcon: targetIcon,
  heroTag: 'Sales Applications',
  heroTitlePrefix: 'Mobile & Web Tools That Help Teams ',
  heroTitleEm: 'Sell More',
  heroLede:
    "Field-sales apps, order-taking tools, quotation builders and sales-performance dashboards that put product, pricing and customer data in your team's hands wherever they are.",
  stats: [
    { to: 25, suffix: '+', label: 'Projects Delivered' },
    { to: 8, suffix: '+', label: 'Expert Engineers' },
    { to: 15, suffix: '+', label: 'Years of Experience' },
    { to: 9, suffix: '/10', label: 'Client Satisfaction' },
  ],
  overviewEyebrow: 'Sales Applications',
  overviewTitle: 'Equip Every Salesperson with the Right Information',
  overviewParagraphs: [
    'Sales reps lose time to paperwork, outdated price lists and unclear targets. A purpose-built sales application streamlines the daily routine so reps spend more time with customers.',
    'Bluesoft IoT builds offline-capable mobile and web apps that sync with your ERP, CRM and inventory — giving managers live visibility into visits, orders and pipeline.',
  ],
  overviewChecks: ['Offline-first mobile apps', 'Product catalogue & live pricing', 'GPS visit tracking', 'ERP / CRM synchronisation'],
  modulesTitle: 'Sales Application Features',
  modulesLead: 'Configure the toolkit your field and inside-sales teams need.',
  modules: [
    { icon: phoneIcon, title: 'Field Sales Mobile App', desc: 'Visit plans, check-ins, customer history and offline order entry.' },
    { icon: tagIcon, title: 'Catalogue, Pricing & Promotions', desc: 'Rich product info, tier pricing, discounts and promotion rules.' },
    { icon: fileTextIcon, title: 'Quotation & Order Builder', desc: 'Create, approve and send quotes and orders with PDF output.' },
    { icon: mapPinIcon, title: 'Route & Territory Management', desc: 'Territory planning, GPS tracking and optimised visit routes.' },
    { icon: targetIcon, title: 'Targets, Incentives & Leaderboards', desc: 'Goal tracking, commissions and gamified performance views.' },
    { icon: reportsIcon, title: 'Sales Analytics Dashboards', desc: 'Real-time sales, margin and coverage reports by rep, product and region.' },
  ],
  whyTitle: 'Sales Software Reps Actually Want to Use',
  whyLead: 'Adoption depends on speed and simplicity. We obsess over the daily workflow.',
  whyFeats: [
    { icon: boltIcon, title: 'Fast & offline-ready', desc: 'Works in low-signal areas and syncs when back online.' },
    { icon: layersIcon, title: 'Connected back-office', desc: 'Orders flow to ERP, inventory and finance automatically.' },
    { icon: crmPeopleIcon, title: 'Manager visibility', desc: 'Live dashboards and alerts for coaching and decisions.' },
  ],
  processTitle: 'From Idea to Launch — Sales Applications',
  processSteps: [
    { title: 'Discover', desc: 'Shadow reps, map the sales cycle and agree success measures.' },
    { title: 'Design', desc: 'Design mobile-first screens and integration points.' },
    { title: 'Develop', desc: 'Build, pilot with a small team, and incorporate field feedback.' },
    { title: 'Deliver & Support', desc: 'Roll out, train, monitor adoption and refine.' },
  ],
  techStack: ['Flutter', 'React Native', 'React', 'Node.js', 'Python', 'PostgreSQL', 'SQLite (offline)', 'Odoo', 'Firebase', 'AWS'],
  useCasesTitle: 'Real-World Sales Applications Use Cases',
  useCases: [
    { icon: phoneIcon, tag: 'FMCG', title: 'Van-sales and order-taking app' },
    { icon: tagIcon, tag: 'Pharma', title: 'Rep visit logging and sample tracking' },
    { icon: fileTextIcon, tag: 'B2B Distribution', title: 'Quote builder and reorder tool' },
    { icon: mapPinIcon, tag: 'Insurance', title: 'Agent lead and proposal app' },
  ],
  faqs: [
    { q: 'Will the app work without internet?', a: 'Yes. We design offline-first apps that store data locally and sync securely when connectivity returns.' },
    { q: 'Can it show real-time stock and pricing?', a: 'Yes, by integrating with your ERP or inventory system.' },
    { q: 'Do you build for both iOS and Android?', a: 'We typically build cross-platform apps that run on both, or native apps where needed.' },
  ],
  relatedSlugs: ['crm', 'erp', 'pos-systems'],
}
