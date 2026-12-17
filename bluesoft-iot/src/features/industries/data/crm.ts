import type { IndustryData } from '../types/industry.types'

const crmPeopleIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>',
}
const targetIcon = { viewBox: '0 0 24 24', icon: '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>' }
const chatIcon = { viewBox: '0 0 24 24', icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>' }
const settingsSunIcon = {
  viewBox: '0 0 24 24',
  icon: '<circle cx="12" cy="12" r="3"></circle><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"></path>',
}
const reportsIcon = {
  viewBox: '0 0 24 24',
  icon: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>',
}

export const crm: IndustryData = {
  slug: 'crm',
  metaTitle: 'CRM Software Development | BLUESOFT IOT SDN BHD',
  metaDescription:
    'Custom CRM platforms that unify leads, customers, communications and service history — with automation and AI insights that help your teams sell more and support better.',
  heroIcon: crmPeopleIcon,
  heroTag: 'CRM Development',
  heroTitlePrefix: 'Customer Relationship Systems That ',
  heroTitleEm: 'Drive Growth',
  heroLede:
    'Custom CRM platforms that unify leads, customers, communications and service history — with automation and AI insights that help your teams sell more and support better.',
  stats: [
    { to: 25, suffix: '+', label: 'Projects Delivered' },
    { to: 8, suffix: '+', label: 'Expert Engineers' },
    { to: 15, suffix: '+', label: 'Years of Experience' },
    { to: 9, suffix: '/10', label: 'Client Satisfaction' },
  ],
  overviewEyebrow: 'CRM Development',
  overviewTitle: 'One View of Every Customer, Across Every Team',
  overviewParagraphs: [
    'When sales, marketing and support work from different spreadsheets and inboxes, customers fall through the cracks. A well-designed CRM puts every interaction in one place and tells your team what to do next.',
    'Bluesoft IoT builds CRMs shaped around your sales process — not the other way around — and connects them to email, WhatsApp, telephony, ERP and marketing tools.',
  ],
  overviewChecks: ['Tailored to your sales process', 'Email, chat & telephony integration', 'Role-based dashboards', 'Open APIs & data migration'],
  modulesTitle: 'CRM Features and Modules',
  modulesLead: 'Configure the CRM your teams will actually enjoy using.',
  modules: [
    { icon: targetIcon, title: 'Lead & Opportunity Management', desc: 'Capture, score and route leads; manage pipeline stages and forecasts.' },
    { icon: crmPeopleIcon, title: 'Contact & Account 360°', desc: 'Full history of calls, emails, quotes, orders and tickets in a single timeline.' },
    { icon: chatIcon, title: 'Omnichannel Communication', desc: 'Email, WhatsApp, SMS and call logging linked to the right customer record.' },
    { icon: settingsSunIcon, title: 'Workflow Automation', desc: 'Triggers, reminders, approvals and assignment rules that remove manual work.' },
    {
      icon: { viewBox: '0 0 24 24', icon: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path>' },
      title: 'Customer Service & Ticketing',
      desc: 'Case management, SLAs, knowledge base and satisfaction surveys.',
    },
    { icon: reportsIcon, title: 'Reports & AI Insights', desc: 'Sales performance, churn risk and next-best-action suggestions.' },
  ],
  whyTitle: 'CRM Built Around the Way You Sell',
  whyLead: 'Adoption is everything. We design for fast, simple daily use and clear management visibility.',
  whyFeats: [
    { icon: targetIcon, title: 'Process-fit design', desc: 'Stages, fields and rules mirror your actual sales cycle.' },
    {
      icon: {
        viewBox: '0 0 24 24',
        icon: '<rect x="3" y="8" width="18" height="12" rx="3"></rect><path d="M12 8V4"></path><circle cx="12" cy="3" r="1"></circle><circle cx="8.5" cy="14" r="1.2"></circle><circle cx="15.5" cy="14" r="1.2"></circle>',
      },
      title: 'AI assistance',
      desc: 'Lead scoring, summaries and suggested follow-ups inside the workflow.',
    },
    {
      icon: {
        viewBox: '0 0 24 24',
        icon: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
      },
      title: 'Connected systems',
      desc: 'Sync with ERP, accounting, marketing and support tools.',
    },
  ],
  processTitle: 'From Idea to Launch — CRM',
  processSteps: [
    { title: 'Discover', desc: 'Map your sales, marketing and service processes and pain points.' },
    { title: 'Design', desc: 'Design data model, screens and automations with your team.' },
    { title: 'Develop', desc: 'Build, migrate data and train users in short iterations.' },
    { title: 'Deliver & Support', desc: 'Go live with support and refine based on adoption metrics.' },
  ],
  techStack: ['React', 'Node.js', 'Python', 'Laravel', 'PostgreSQL', 'Odoo', 'Twilio', 'WhatsApp API', 'Power BI', 'AWS', 'Docker'],
  useCasesTitle: 'Real-World CRM Use Cases',
  useCases: [
    { icon: targetIcon, tag: 'Sales Teams', title: 'Pipeline management with automated follow-ups' },
    { icon: crmPeopleIcon, tag: 'Service Desk', title: 'Ticketing with SLA tracking and customer portal' },
    { icon: chatIcon, tag: 'Marketing', title: 'Campaign tracking linked to lead conversion' },
    { icon: settingsSunIcon, tag: 'Field Sales', title: 'Mobile CRM with visit planning and offline sync' },
  ],
  faqs: [
    {
      q: 'Why build a custom CRM instead of buying one?',
      a: 'Custom CRMs fit your exact process, avoid per-seat licence creep and integrate tightly with your own systems. We can also extend an existing CRM if that suits you better.',
    },
    {
      q: 'Can you migrate our current customer data?',
      a: 'Yes. We clean, map and import data from spreadsheets or legacy systems, and validate it with your team before go-live.',
    },
    { q: 'Is mobile access included?', a: 'We typically deliver responsive web plus optional native or cross-platform mobile apps for field teams.' },
  ],
  relatedSlugs: ['sales-applications', 'ecommerce', 'ai-agent-tools'],
}
