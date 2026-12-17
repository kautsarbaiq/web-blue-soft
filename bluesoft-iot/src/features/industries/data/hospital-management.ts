import type { IndustryData } from '../types/industry.types'

const peopleIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>',
}
const fileTextIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>',
}
const hospitalBedIcon = { viewBox: '0 0 24 24', icon: '<path d="M3 21V7l9-4 9 4v14z"></path><path d="M12 8v6M9 11h6"></path>' }
const activityIcon = { viewBox: '0 0 24 24', icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>' }
const boxIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>',
}
const creditCardIcon = { viewBox: '0 0 24 24', icon: '<rect x="1" y="4" width="22" height="16" rx="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line>' }
const shieldLockIcon = { viewBox: '0 0 24 24', icon: '<rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>' }
const clockIcon = { viewBox: '0 0 24 24', icon: '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>' }
const layersIcon = {
  viewBox: '0 0 24 24',
  icon: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
}

export const hospitalManagement: IndustryData = {
  slug: 'hospital-management',
  metaTitle: 'Hospital Management Software Development | BLUESOFT IOT SDN BHD',
  metaDescription:
    'A complete hospital information system covering patient registration, OPD / IPD, pharmacy, laboratory, billing and electronic medical records — designed for clinical efficiency and data privacy.',
  heroIcon: { viewBox: '0 0 24 24', icon: '<path d="M3 21V7l9-4 9 4v14z"></path><path d="M12 8v6M9 11h6"></path>' },
  heroTag: 'Hospital Management System',
  heroTitlePrefix: 'Integrated HMS for ',
  heroTitleEm: 'Hospitals & Clinics',
  heroLede:
    'A complete hospital information system covering patient registration, OPD / IPD, pharmacy, laboratory, billing and electronic medical records — designed for clinical efficiency and data privacy.',
  stats: [
    { to: 25, suffix: '+', label: 'Projects Delivered' },
    { to: 8, suffix: '+', label: 'Expert Engineers' },
    { to: 15, suffix: '+', label: 'Years of Experience' },
    { to: 9, suffix: '/10', label: 'Client Satisfaction' },
  ],
  overviewEyebrow: 'Hospital Management System',
  overviewTitle: 'Streamline Care Delivery from Front Desk to Discharge',
  overviewParagraphs: [
    "Hospitals juggle registration, doctors' schedules, wards, pharmacy, labs and billing every minute. A connected HMS removes duplicate entry and gives clinicians the right information at the right time.",
    'Bluesoft IoT builds configurable hospital systems with role-based access, audit logs and standards-based integrations, tailored for single clinics through multi-branch hospital groups.',
  ],
  overviewChecks: ['OPD, IPD & emergency workflows', 'EMR with role-based access', 'Pharmacy, lab & radiology integration', 'Insurance and billing automation'],
  modulesTitle: 'Hospital Management Modules',
  modulesLead: 'Pick the modules your facility needs and expand over time.',
  modules: [
    { icon: peopleIcon, title: 'Patient Registration & Appointments', desc: 'Unique patient IDs, online booking, queues and doctor scheduling.' },
    { icon: fileTextIcon, title: 'Electronic Medical Records', desc: 'Consultation notes, prescriptions, vitals and history with structured data.' },
    { icon: hospitalBedIcon, title: 'IPD, Wards & Operation Theatre', desc: 'Admission, bed management, nursing notes, OT scheduling and discharge.' },
    { icon: activityIcon, title: 'Laboratory & Radiology (LIS / RIS)', desc: 'Test ordering, sample tracking, results and report delivery.' },
    { icon: boxIcon, title: 'Pharmacy & Inventory', desc: 'Prescription dispensing, stock control, expiry alerts and purchasing.' },
    { icon: creditCardIcon, title: 'Billing, Insurance & Reports', desc: 'Itemised bills, claims, TPA workflows and management analytics.' },
  ],
  whyTitle: 'Healthcare Software With Privacy at Its Core',
  whyLead: 'Clinical systems demand reliability and confidentiality. Our designs reflect that responsibility.',
  whyFeats: [
    { icon: shieldLockIcon, title: 'Privacy & access control', desc: 'Role-based permissions, encryption and complete audit trails.' },
    { icon: clockIcon, title: 'Reliable around the clock', desc: 'High availability with backup and disaster-recovery planning.' },
    { icon: layersIcon, title: 'Standards-based integration', desc: 'HL7 / FHIR-friendly APIs for devices, labs and external systems.' },
  ],
  processTitle: 'From Idea to Launch — Hospital Management',
  processSteps: [
    { title: 'Discover', desc: 'Observe workflows across departments and capture clinical and admin requirements.' },
    { title: 'Design', desc: 'Design modules, patient journeys and integration points with clinicians.' },
    { title: 'Develop', desc: 'Build, test with real scenarios and migrate existing records safely.' },
    { title: 'Deliver & Support', desc: 'Staff training, phased rollout and 24/7 support.' },
  ],
  techStack: ['Java', '.NET Core', 'React', 'Flutter', 'PostgreSQL', 'HL7 / FHIR', 'Redis', 'Docker', 'Kubernetes', 'AWS', 'Azure'],
  useCasesTitle: 'Real-World Hospital Management Use Cases',
  useCases: [
    { icon: peopleIcon, tag: 'Clinics', title: 'Lightweight HMS with appointments and billing' },
    { icon: fileTextIcon, tag: 'Hospitals', title: 'Multi-department EMR, IPD and pharmacy' },
    { icon: hospitalBedIcon, tag: 'Hospital Groups', title: 'Central patient records across branches' },
    { icon: activityIcon, tag: 'Diagnostics', title: 'LIS with barcode samples and online reports' },
  ],
  faqs: [
    {
      q: 'Can the system handle multiple branches?',
      a: 'Yes. We design multi-branch setups with shared patient records, branch-level reporting and central administration.',
    },
    {
      q: 'How do you protect patient data?',
      a: 'We use encryption, strict role-based access, audit logging and secure hosting, and align with applicable healthcare data-protection requirements for your region.',
    },
    { q: 'Can you integrate lab machines and medical devices?', a: 'Yes, through standard protocols and gateways where the devices support them.' },
  ],
  relatedSlugs: ['healthcare', 'erp', 'ai-agent-tools'],
}
