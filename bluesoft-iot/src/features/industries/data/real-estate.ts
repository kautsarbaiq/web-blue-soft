import type { IndustryData } from '../types/industry.types'

const searchIcon = { viewBox: '0 0 24 24', icon: '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>' }
const houseIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>',
}
const gridIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect>',
}
const settingsSunIcon = {
  viewBox: '0 0 24 24',
  icon: '<circle cx="12" cy="12" r="3"></circle><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"></path>',
}
const globeIcon = {
  viewBox: '0 0 24 24',
  icon: '<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',
}
const wifiIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0"></path><circle cx="12" cy="20" r="1"></circle>',
}
const mapPinIcon = { viewBox: '0 0 24 24', icon: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>' }
const creditCardIcon = { viewBox: '0 0 24 24', icon: '<rect x="1" y="4" width="22" height="16" rx="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line>' }

export const realEstate: IndustryData = {
  slug: 'real-estate',
  metaTitle: 'Real Estate Software Development | BLUESOFT IOT SDN BHD',
  metaDescription:
    'Listing portals, property management systems, developer sales tools and virtual-tour experiences that help you market, sell, lease and manage property portfolios.',
  heroIcon: houseIcon,
  heroTag: 'Real Estate Software',
  heroTitlePrefix: 'Property Platforms for ',
  heroTitleEm: 'Agents, Developers & Owners',
  heroLede:
    'Listing portals, property management systems, developer sales tools and virtual-tour experiences that help you market, sell, lease and manage property portfolios.',
  stats: [
    { to: 25, suffix: '+', label: 'Projects Delivered' },
    { to: 8, suffix: '+', label: 'Expert Engineers' },
    { to: 15, suffix: '+', label: 'Years of Experience' },
    { to: 9, suffix: '/10', label: 'Client Satisfaction' },
  ],
  overviewEyebrow: 'Real Estate Software',
  overviewTitle: 'Technology That Moves Properties and Portfolios Forward',
  overviewParagraphs: [
    'Buyers expect to search by map, view rich media and enquire instantly. Landlords and managers need tidy records of tenants, rent and maintenance. Developers need to track units from launch to handover.',
    'Bluesoft IoT builds the portals and back-office systems for each of these needs, including smart-building IoT features for modern developments.',
  ],
  overviewChecks: ['Map-based property search', 'Tenant, lease & rent management', 'Developer unit & booking tracking', 'Virtual tours and smart-building IoT'],
  modulesTitle: 'Real Estate Solutions',
  modulesLead: 'Portals and management systems for every stage of the property lifecycle.',
  modules: [
    { icon: searchIcon, title: 'Property Listing Portal', desc: 'Advanced search, maps, saved searches, agent profiles and lead capture.' },
    { icon: houseIcon, title: 'Property Management System', desc: 'Units, leases, rent collection, invoices and tenant communications.' },
    { icon: gridIcon, title: 'Developer Sales & Inventory', desc: 'Unit availability, booking, payment schedules and buyer tracking.' },
    { icon: settingsSunIcon, title: 'Maintenance & Facilities', desc: 'Work orders, vendor tracking, inspections and SLA reporting.' },
    { icon: globeIcon, title: 'Virtual Tours & Media', desc: '360° tours, floor plans and video walkthroughs embedded in listings.' },
    { icon: wifiIcon, title: 'Smart Building & IoT', desc: 'Access control, metering and environmental sensing for connected buildings.' },
  ],
  whyTitle: 'From Listing to Lease, Fully Connected',
  whyLead: 'A single platform for marketing, transactions and day-to-day operations reduces effort and errors.',
  whyFeats: [
    { icon: mapPinIcon, title: 'Map-first experiences', desc: 'Fast geo-search and neighbourhood insights for buyers and renters.' },
    { icon: creditCardIcon, title: 'Finance-ready', desc: 'Rent schedules, receipts and accounting integrations.' },
    { icon: wifiIcon, title: 'Smart-building ready', desc: 'IoT integration for metering, access and monitoring.' },
  ],
  processTitle: 'From Idea to Launch — Real Estate',
  processSteps: [
    { title: 'Discover', desc: 'Understand your portfolio, users, revenue model and workflows.' },
    { title: 'Design', desc: 'Design listing flows, management tools and data model.' },
    { title: 'Develop', desc: 'Build portal, admin and mobile apps with agile sprints.' },
    { title: 'Deliver & Support', desc: 'Launch, import data and refine with usage insights.' },
  ],
  techStack: ['React', 'Next.js', 'Node.js', 'Laravel', 'PostgreSQL / PostGIS', 'Elasticsearch', 'Mapbox', 'Flutter', 'AWS', 'Docker'],
  useCasesTitle: 'Real-World Real Estate Use Cases',
  useCases: [
    { icon: searchIcon, tag: 'Agencies', title: 'Listing portal with CRM and lead routing' },
    { icon: houseIcon, tag: 'Landlords', title: 'Rent and maintenance management' },
    { icon: gridIcon, tag: 'Developers', title: 'Sales gallery with unit booking' },
    { icon: settingsSunIcon, tag: 'Co-living', title: 'Resident app with smart access' },
  ],
  faqs: [
    {
      q: 'Can you build a property portal like the large listing sites?',
      a: 'We can build portals of any scale, from niche local marketplaces to national platforms, with robust search, maps and agent tools.',
    },
    { q: 'Do you build management tools for landlords?', a: 'Yes — leases, rent, deposits, inspections and maintenance workflows are standard modules.' },
    { q: 'Can you integrate smart locks and meters?', a: 'Yes, through our IoT practice and common device protocols.' },
  ],
  relatedSlugs: ['crm', 'erp', 'travel-hospitality'],
}
