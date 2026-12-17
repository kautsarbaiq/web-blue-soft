import type { IndustryData } from '../types/industry.types'

const heartIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>',
}
const flagIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" y1="22" x2="4" y2="15"></line>',
}
const peopleIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>',
}
const donorCrmIcon = {
  viewBox: '0 0 24 24',
  icon: '<ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>',
}
const barsIcon = {
  viewBox: '0 0 24 24',
  icon: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>',
}
const globeIcon = {
  viewBox: '0 0 24 24',
  icon: '<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',
}
const settingsSunIcon = {
  viewBox: '0 0 24 24',
  icon: '<circle cx="12" cy="12" r="3"></circle><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"></path>',
}
const shieldCheckIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline>',
}

export const ngoWebsites: IndustryData = {
  slug: 'ngo-websites',
  metaTitle: 'NGO Websites Software Development | BLUESOFT IOT SDN BHD',
  metaDescription:
    'Impactful websites, donation platforms and volunteer management systems for NGOs, charities and foundations — accessible, affordable to run and designed to inspire action.',
  heroIcon: globeIcon,
  heroTag: 'NGO & Non-profit Websites',
  heroTitlePrefix: 'Websites & Platforms That Amplify ',
  heroTitleEm: 'Your Mission',
  heroLede:
    'Impactful websites, donation platforms and volunteer management systems for NGOs, charities and foundations — accessible, affordable to run and designed to inspire action.',
  stats: [
    { to: 25, suffix: '+', label: 'Projects Delivered' },
    { to: 8, suffix: '+', label: 'Expert Engineers' },
    { to: 15, suffix: '+', label: 'Years of Experience' },
    { to: 9, suffix: '/10', label: 'Client Satisfaction' },
  ],
  overviewEyebrow: 'NGO & Non-profit Websites',
  overviewTitle: 'Tell Your Story. Grow Your Support. Show Your Impact.',
  overviewParagraphs: [
    'Non-profits need to inspire supporters, raise funds and report transparently with limited budgets and small teams. Your website is often your most important fundraising channel.',
    'Bluesoft IoT designs accessible, mobile-friendly NGO sites with built-in donation tools, campaign pages, volunteer sign-up and impact dashboards that are easy for non-technical staff to manage.',
  ],
  overviewChecks: ['Secure online donations', 'Campaign & event pages', 'Volunteer management', 'Accessible, multilingual design'],
  modulesTitle: 'NGO Website & Platform Features',
  modulesLead: 'Purpose-built tools for fundraising, engagement and transparency.',
  modules: [
    { icon: heartIcon, title: 'Donation & Fundraising', desc: 'One-time and recurring giving, campaign thermometers and donor receipts.' },
    { icon: flagIcon, title: 'Campaign & Event Pages', desc: 'Storytelling templates, registrations and ticketing for events.' },
    { icon: peopleIcon, title: 'Volunteer Management', desc: 'Sign-up, skills, shifts, hours tracking and communications.' },
    { icon: donorCrmIcon, title: 'Donor & Member CRM', desc: 'Supporter records, segmentation, email journeys and gift aid / tax records.' },
    { icon: barsIcon, title: 'Impact Dashboards & Reports', desc: 'Beneficiary numbers, project progress and annual-report exports.' },
    { icon: globeIcon, title: 'Multilingual & Accessible CMS', desc: 'Easy content editing, language switching and accessibility best practices.' },
  ],
  whyTitle: 'Digital Presence With Purpose',
  whyLead: 'We keep costs sensible and the tools simple, so your team can focus on the cause.',
  whyFeats: [
    { icon: heartIcon, title: 'Mission-aligned design', desc: 'Storytelling layouts that build trust and drive action.' },
    { icon: settingsSunIcon, title: 'Easy to manage', desc: 'Friendly CMS so staff can update content without developers.' },
    { icon: shieldCheckIcon, title: 'Transparent & secure', desc: 'Safe payments and clear donor data handling.' },
  ],
  processTitle: 'From Idea to Launch — NGO Websites',
  processSteps: [
    { title: 'Discover', desc: 'Learn your mission, audience, programmes and fundraising goals.' },
    { title: 'Design', desc: 'Design content structure, donation flow and brand look.' },
    { title: 'Develop', desc: 'Build, test accessibility and train your staff to edit content.' },
    { title: 'Deliver & Support', desc: 'Launch, track campaigns and improve over time.' },
  ],
  techStack: ['WordPress', 'React', 'Next.js', 'Laravel', 'Stripe', 'PayPal', 'PostgreSQL', 'Mailchimp API', 'AWS', 'Cloudflare'],
  useCasesTitle: 'Real-World NGO Websites Use Cases',
  useCases: [
    { icon: heartIcon, tag: 'Charities', title: 'Donation site with recurring giving' },
    { icon: flagIcon, tag: 'Foundations', title: 'Grant application portal' },
    { icon: peopleIcon, tag: 'Community Groups', title: 'Volunteer scheduling and events' },
    { icon: donorCrmIcon, tag: 'Relief Orgs', title: 'Campaign pages with impact tracking' },
  ],
  faqs: [
    { q: 'Can supporters donate monthly?', a: 'Yes. We integrate recurring-payment options through trusted gateways, with automatic receipts.' },
    { q: 'Can our staff edit the site themselves?', a: 'Yes. We provide an easy content management system and training.' },
    { q: 'Do you offer accessible designs?', a: 'We follow accessibility best practices such as clear contrast, keyboard navigation and semantic markup.' },
  ],
  relatedSlugs: ['crm', 'uae-immigration-systems', 'erp'],
}
