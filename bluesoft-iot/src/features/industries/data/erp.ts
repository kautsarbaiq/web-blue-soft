import type { IndustryData } from '../types/industry.types'

const crmPeopleIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>',
}
const settingsSunIcon = {
  viewBox: '0 0 24 24',
  icon: '<circle cx="12" cy="12" r="3"></circle><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"></path>',
}
const creditCardIcon = { viewBox: '0 0 24 24', icon: '<rect x="1" y="4" width="22" height="16" rx="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line>' }
const boxIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>',
}
const layersIcon = {
  viewBox: '0 0 24 24',
  icon: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
}

export const erp: IndustryData = {
  slug: 'erp',
  metaTitle: 'Odoo & Custom ERP Software Development | BLUESOFT IOT SDN BHD',
  metaDescription:
    'Odoo implementation, customisation and fully custom ERP development — unifying finance, inventory, manufacturing, HR and sales on a single, scalable platform.',
  heroIcon: { viewBox: '0 0 24 24', icon: '<rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect>' },
  heroTag: 'ERP Solutions',
  heroTitlePrefix: 'One Connected System to ',
  heroTitleEm: 'Run Your Business',
  heroLede:
    'Odoo implementation, customisation and fully custom ERP development — unifying finance, inventory, manufacturing, HR and sales on a single, scalable platform.',
  stats: [
    { to: 25, suffix: '+', label: 'Projects Delivered' },
    { to: 8, suffix: '+', label: 'Expert Engineers' },
    { to: 15, suffix: '+', label: 'Years of Experience' },
    { to: 9, suffix: '/10', label: 'Client Satisfaction' },
  ],
  overviewEyebrow: 'ERP Solutions',
  overviewTitle: 'Replace Disconnected Tools with a Single Source of Truth',
  overviewParagraphs: [
    'Growing companies often run on a patchwork of spreadsheets and standalone apps. An ERP connects accounting, stock, purchasing, production, HR and sales so decisions are based on live, consistent data.',
    'Bluesoft IoT delivers Odoo implementations and bespoke ERP builds, including local tax and localisation, custom modules, integrations and data migration.',
  ],
  overviewChecks: ['Odoo setup, customisation & migration', 'Fully custom ERP modules', 'Local tax & localisation support', 'Training and long-term support'],
  modulesTitle: 'ERP Modules and Services',
  modulesLead: 'Start with what you need today and add modules as you grow.',
  modules: [
    { icon: creditCardIcon, title: 'Finance & Accounting', desc: 'General ledger, invoicing, payments, multi-currency and tax reporting.' },
    { icon: boxIcon, title: 'Inventory & Warehouse', desc: 'Multi-location stock, barcode scanning, batch / serial tracking and replenishment.' },
    { icon: settingsSunIcon, title: 'Manufacturing & MRP', desc: 'Bills of materials, work orders, planning and shop-floor tracking.' },
    { icon: crmPeopleIcon, title: 'HR & Payroll', desc: 'Employee records, leave, attendance, payroll and performance.' },
    {
      icon: {
        viewBox: '0 0 24 24',
        icon: '<circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>',
      },
      title: 'Sales, Purchase & CRM',
      desc: 'Quotation-to-cash and procure-to-pay workflows with approvals.',
    },
    {
      icon: { viewBox: '0 0 24 24', icon: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>' },
      title: 'BI Dashboards & Integrations',
      desc: 'Executive dashboards plus connections to e-commerce, POS and third-party apps.',
    },
  ],
  whyTitle: 'ERP Delivery That Sticks',
  whyLead: 'Success depends on process fit, clean data and user adoption — all of which we plan for from day one.',
  whyFeats: [
    { icon: layersIcon, title: 'Odoo and custom expertise', desc: 'We know when to configure, when to customise and when to build.' },
    {
      icon: {
        viewBox: '0 0 24 24',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>',
      },
      title: 'Careful data migration',
      desc: 'Mapping, cleansing and reconciliation so go-live starts on solid data.',
    },
    { icon: crmPeopleIcon, title: 'Adoption focus', desc: 'Role-based training and hands-on post-launch support.' },
  ],
  processTitle: 'From Idea to Launch — Odoo & Custom ERP',
  processSteps: [
    { title: 'Discover', desc: 'Analyse processes, modules needed, reporting and integrations.' },
    { title: 'Design', desc: 'Fit-gap analysis, solution design and implementation plan.' },
    { title: 'Develop', desc: 'Configure, customise, migrate data and test with key users.' },
    { title: 'Deliver & Support', desc: 'Training, phased go-live and ongoing support.' },
  ],
  techStack: ['Odoo', 'Python', 'PostgreSQL', 'Java', '.NET Core', 'React', 'REST APIs', 'Power BI', 'Docker', 'AWS', 'Azure'],
  useCasesTitle: 'Real-World Odoo & Custom ERP Use Cases',
  useCases: [
    { icon: creditCardIcon, tag: 'Manufacturers', title: 'MRP with shop-floor tracking and costing' },
    { icon: boxIcon, tag: 'Distributors', title: 'Multi-warehouse stock and sales automation' },
    { icon: settingsSunIcon, tag: 'Services', title: 'Project billing, timesheets and HR in one' },
    { icon: crmPeopleIcon, tag: 'Retail Groups', title: 'Central ERP linked to POS and e-commerce' },
  ],
  faqs: [
    {
      q: 'Should we choose Odoo or a fully custom ERP?',
      a: 'Odoo suits many businesses and speeds delivery. Custom is better for unique processes. We run a fit-gap analysis and recommend the approach with the best long-term value.',
    },
    {
      q: 'How long does an ERP project take?',
      a: 'It depends on scope. Smaller Odoo rollouts can be delivered in weeks, while multi-module or custom projects are phased over several months.',
    },
    { q: 'Can you integrate the ERP with our other systems?', a: 'Yes — e-commerce, POS, CRM, banks, couriers and IoT devices are all common integrations.' },
  ],
  relatedSlugs: ['pos-systems', 'logistics-supply-chain', 'sales-applications'],
}
