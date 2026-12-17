import type { IndustryData } from '../types/industry.types'

const phoneIcon = { viewBox: '0 0 24 24', icon: '<rect x="5" y="2" width="14" height="20" rx="2"></rect><path d="M12 18h.01"></path>' }
const activityIcon = { viewBox: '0 0 24 24', icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>' }
const calendarIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>',
}
const heartIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>',
}
const aiChipIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="3" y="8" width="18" height="12" rx="3"></rect><path d="M12 8V4"></path><circle cx="12" cy="3" r="1"></circle><circle cx="8.5" cy="14" r="1.2"></circle><circle cx="15.5" cy="14" r="1.2"></circle>',
}
const barsIcon = {
  viewBox: '0 0 24 24',
  icon: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>',
}
const lockIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>',
}
const wifiIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0"></path><circle cx="12" cy="20" r="1"></circle>',
}
const peopleIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>',
}

export const healthcare: IndustryData = {
  slug: 'healthcare',
  metaTitle: 'Healthcare Software Development | BLUESOFT IOT SDN BHD',
  metaDescription:
    'Telemedicine, patient engagement apps, remote monitoring and health analytics — secure digital tools that extend care beyond the clinic walls.',
  heroIcon: heartIcon,
  heroTag: 'Healthcare Technology',
  heroTitlePrefix: 'Digital Health Solutions for ',
  heroTitleEm: 'Patients & Providers',
  heroLede:
    'Telemedicine, patient engagement apps, remote monitoring and health analytics — secure digital tools that extend care beyond the clinic walls.',
  stats: [
    { to: 25, suffix: '+', label: 'Projects Delivered' },
    { to: 8, suffix: '+', label: 'Expert Engineers' },
    { to: 15, suffix: '+', label: 'Years of Experience' },
    { to: 9, suffix: '/10', label: 'Client Satisfaction' },
  ],
  overviewEyebrow: 'Healthcare Technology',
  overviewTitle: 'Care That Reaches Patients Wherever They Are',
  overviewParagraphs: [
    'Healthcare is moving towards connected, patient-centred models: virtual consultations, home monitoring and personalised follow-up. Providers need technology that is simple for patients and dependable for clinicians.',
    'Bluesoft IoT builds secure health apps, wearables integrations and analytics platforms that fit alongside your existing clinical systems.',
  ],
  overviewChecks: ['Telemedicine & e-prescriptions', 'Wearable & IoT vitals integration', 'Patient apps and reminders', 'Privacy-first architecture'],
  modulesTitle: 'Healthcare Solutions We Build',
  modulesLead: 'Digital services for clinics, hospitals, insurers and health-tech startups.',
  modules: [
    { icon: phoneIcon, title: 'Telemedicine Platform', desc: 'Secure video visits, scheduling, e-prescriptions and payments.' },
    { icon: activityIcon, title: 'Remote Patient Monitoring', desc: 'Connect BP monitors, glucometers and wearables with clinician alerts.' },
    { icon: calendarIcon, title: 'Appointment & Clinic Booking', desc: 'Online booking, reminders, queue updates and no-show reduction.' },
    { icon: heartIcon, title: 'Patient Engagement App', desc: 'Medication reminders, health records, care plans and secure messaging.' },
    { icon: aiChipIcon, title: 'AI Triage & Clinical Insights', desc: 'Symptom intake, risk flags and decision support for clinicians.' },
    { icon: barsIcon, title: 'Population Health Analytics', desc: 'Dashboards for outcomes, utilisation and chronic-care programmes.' },
  ],
  whyTitle: 'Healthcare Innovation, Responsibly Delivered',
  whyLead: 'We balance innovation with privacy, safety and clinical usability.',
  whyFeats: [
    { icon: lockIcon, title: 'Privacy by design', desc: 'Encryption, consent management and access auditing.' },
    { icon: wifiIcon, title: 'Connected devices', desc: 'IoT integration for continuous, accurate patient data.' },
    { icon: peopleIcon, title: 'Clinician-friendly UX', desc: 'Designed with care teams to reduce admin burden.' },
  ],
  processTitle: 'From Idea to Launch — Healthcare',
  processSteps: [
    { title: 'Discover', desc: 'Understand care pathways, patients, regulations and goals.' },
    { title: 'Design', desc: 'Design patient and clinician journeys with privacy controls.' },
    { title: 'Develop', desc: 'Build, validate with clinical users and test device integrations.' },
    { title: 'Deliver & Support', desc: 'Launch, monitor outcomes and refine with feedback.' },
  ],
  techStack: ['Flutter', 'React', 'Node.js', 'Python', 'WebRTC', 'FHIR', 'MQTT', 'PostgreSQL', 'AWS', 'Azure', 'Docker'],
  useCasesTitle: 'Real-World Healthcare Use Cases',
  useCases: [
    { icon: phoneIcon, tag: 'Virtual Clinics', title: 'Telehealth with e-prescriptions' },
    { icon: activityIcon, tag: 'Chronic Care', title: 'Home monitoring with alert thresholds' },
    { icon: calendarIcon, tag: 'Wellness', title: 'Patient app with plans and reminders' },
    { icon: heartIcon, tag: 'Insurers', title: 'Digital health programme analytics' },
  ],
  faqs: [
    {
      q: 'Is the telemedicine platform secure?',
      a: 'We use encrypted video, authenticated access and audit logs, and design to meet healthcare privacy requirements for your region.',
    },
    { q: 'Can you integrate with wearables?', a: 'Yes, via vendor SDKs, Bluetooth devices or gateway-based IoT integrations.' },
    { q: 'Does it work alongside our hospital system?', a: 'Yes — we integrate with HMS / EMR platforms through standard APIs.' },
  ],
  relatedSlugs: ['hospital-management', 'ai-agent-tools', 'crm'],
}
