import type { IndustryData } from '../types/industry.types'

const fileTextIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>',
}
const scanIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"></path><line x1="7" y1="12" x2="17" y2="12"></line>',
}
const calendarIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>',
}
const bellIcon = { viewBox: '0 0 24 24', icon: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path>' }
const creditCardIcon = { viewBox: '0 0 24 24', icon: '<rect x="1" y="4" width="22" height="16" rx="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line>' }
const peopleIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>',
}
const shieldLockIcon = { viewBox: '0 0 24 24', icon: '<rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>' }
const globeIcon = {
  viewBox: '0 0 24 24',
  icon: '<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',
}
const sunSettingsIcon = {
  viewBox: '0 0 24 24',
  icon: '<circle cx="12" cy="12" r="3"></circle><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"></path>',
}

export const uaeImmigrationSystems: IndustryData = {
  slug: 'uae-immigration-systems',
  metaTitle: 'UAE Immigration Systems Software Development | BLUESOFT IOT SDN BHD',
  metaDescription:
    'Secure software for visa-service providers, PRO and typing centres, and immigration consultancies — application tracking, document verification, appointments and client portals built for UAE workflows.',
  heroIcon: { viewBox: '0 0 24 24', icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>' },
  heroTag: 'UAE Immigration & Visa Systems',
  heroTitlePrefix: 'Digital Case & Visa Management for ',
  heroTitleEm: 'UAE Immigration Services',
  heroLede:
    'Secure software for visa-service providers, PRO and typing centres, and immigration consultancies — application tracking, document verification, appointments and client portals built for UAE workflows.',
  stats: [
    { to: 25, suffix: '+', label: 'Projects Delivered' },
    { to: 8, suffix: '+', label: 'Expert Engineers' },
    { to: 15, suffix: '+', label: 'Years of Experience' },
    { to: 9, suffix: '/10', label: 'Client Satisfaction' },
  ],
  overviewEyebrow: 'UAE Immigration & Visa Systems',
  overviewTitle: 'Organise Every Application from Intake to Approval',
  overviewParagraphs: [
    'Immigration and visa-service businesses manage large volumes of applications, documents, fees and deadlines across many clients and government steps. Missed expiries or lost documents are costly.',
    'Bluesoft IoT builds case-management and client-portal software for such service providers — with bilingual (English / Arabic) interfaces, secure document handling and clear status tracking. These are private business systems for service providers and do not replace official government platforms.',
  ],
  overviewChecks: ['Bilingual English / Arabic interfaces', 'Document OCR & checklist validation', 'Expiry reminders & status tracking', 'Secure, role-based access'],
  modulesTitle: 'Immigration Service Solutions',
  modulesLead: 'Tools that help service providers deliver faster, more transparent client experiences.',
  modules: [
    { icon: fileTextIcon, title: 'Application & Case Management', desc: 'Configurable workflows for visa, residency, Emirates ID and permit services.' },
    { icon: scanIcon, title: 'Document Capture & Verification', desc: 'Scan, OCR and checklist validation to reduce rejected submissions.' },
    { icon: calendarIcon, title: 'Appointments & Queue', desc: 'Online booking, service-centre queues and SMS / WhatsApp reminders.' },
    { icon: bellIcon, title: 'Expiry & Renewal Alerts', desc: 'Automatic reminders for visa, passport, labour card and licence deadlines.' },
    { icon: creditCardIcon, title: 'Fees, Invoicing & Payments', desc: 'Government fee tracking, service charges, VAT invoices and receipts.' },
    { icon: peopleIcon, title: 'Client Portal & Mobile App', desc: 'Clients upload documents, track status and message the team securely.' },
  ],
  whyTitle: 'Accuracy, Security and Clear Communication',
  whyLead: 'Handling identity documents demands rigorous data protection and well-controlled processes.',
  whyFeats: [
    { icon: shieldLockIcon, title: 'Protected personal data', desc: 'Encryption, strict permissions and audit logs for sensitive documents.' },
    { icon: globeIcon, title: 'Arabic & English ready', desc: 'Right-to-left layouts and multilingual notifications.' },
    { icon: sunSettingsIcon, title: 'Workflow flexibility', desc: 'Adapt steps and checklists as procedures change.' },
  ],
  processTitle: 'From Idea to Launch — UAE Immigration Systems',
  processSteps: [
    { title: 'Discover', desc: 'Review your service catalogue, process steps and staffing model.' },
    { title: 'Design', desc: 'Design workflows, checklists, roles and the client portal.' },
    { title: 'Develop', desc: 'Build, test with real case scenarios and import current records.' },
    { title: 'Deliver & Support', desc: 'Train staff, go live and keep workflows up to date.' },
  ],
  techStack: ['React', 'Node.js', 'Python', 'OCR Engines', 'PostgreSQL', 'Flutter', 'WhatsApp API', 'S3 Storage', 'AWS', 'Docker'],
  useCasesTitle: 'Real-World UAE Immigration Systems Use Cases',
  useCases: [
    { icon: fileTextIcon, tag: 'Typing Centres', title: 'Case tracking with fee and receipt management' },
    { icon: scanIcon, tag: 'PRO Services', title: 'Corporate visa and licence renewals' },
    { icon: calendarIcon, tag: 'Consultancies', title: 'Client portal with document upload' },
    { icon: bellIcon, tag: 'Recruitment', title: 'Worker visa pipeline and expiry alerts' },
  ],
  faqs: [
    {
      q: 'Do these systems connect to government portals?',
      a: 'These are independent business-management systems. Where official services offer approved APIs or integration routes, we can discuss supported options; otherwise staff continue to submit on official channels while the system tracks progress.',
    },
    {
      q: 'How is client document data protected?',
      a: 'Documents are encrypted, access is role-based, and every view or change is logged. We can also configure retention rules.',
    },
    { q: 'Is Arabic supported?', a: 'Yes — bilingual interfaces with right-to-left layouts, plus Arabic and English client messages.' },
  ],
  relatedSlugs: ['crm', 'ngo-websites', 'erp'],
}
