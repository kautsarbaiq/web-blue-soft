import type { IndustryData } from '../types/industry.types'

const calendarIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>',
}
const houseIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>',
}
const globeIcon = {
  viewBox: '0 0 24 24',
  icon: '<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',
}
const mapPinIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>',
}
const phoneIcon = { viewBox: '0 0 24 24', icon: '<rect x="5" y="2" width="14" height="20" rx="2"></rect><path d="M12 18h.01"></path>' }
const wifiIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0"></path><circle cx="12" cy="20" r="1"></circle>',
}
const clockIcon = { viewBox: '0 0 24 24', icon: '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>' }

export const travelHospitality: IndustryData = {
  slug: 'travel-hospitality',
  metaTitle: 'Travel & Hospitality Software Development | BLUESOFT IOT SDN BHD',
  metaDescription:
    'We create booking engines, property management tools and travel portals that help hotels, tour operators and travel agencies increase direct bookings and delight guests.',
  heroIcon: {
    viewBox: '0 0 24 24',
    icon: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2l-1.1 1.1 6.3 3.6-3.5 3.5-3-.5-1 1 4 2 2 4 1-1-.5-3 3.5-3.5 3.6 6.3z"></path>',
  },
  heroTag: 'Travel & Hospitality Software',
  heroTitlePrefix: 'Booking and Guest-Experience Platforms for ',
  heroTitleEm: 'Travel & Hotels',
  heroLede:
    'We create booking engines, property management tools and travel portals that help hotels, tour operators and travel agencies increase direct bookings and delight guests.',
  stats: [
    { to: 25, suffix: '+', label: 'Projects Delivered' },
    { to: 8, suffix: '+', label: 'Expert Engineers' },
    { to: 15, suffix: '+', label: 'Years of Experience' },
    { to: 9, suffix: '/10', label: 'Client Satisfaction' },
  ],
  overviewEyebrow: 'Travel & Hospitality Software',
  overviewTitle: 'Turn Every Journey into a Seamless Experience',
  overviewParagraphs: [
    'Travellers expect to search, compare, book and manage trips in a few taps. Bluesoft IoT builds responsive booking and operations software that keeps inventory accurate and guests informed.',
    'We integrate with channel managers, GDS and payment providers, and add smart-room and IoT features for properties that want to stand out.',
  ],
  overviewChecks: ['Booking engines & channel manager sync', 'Hotel / PMS and tour operator tools', 'Multi-language, multi-currency', 'Guest apps & smart-room IoT'],
  modulesTitle: 'Travel & Hospitality Solutions',
  modulesLead: 'Modules for properties, operators and online travel agencies.',
  modules: [
    { icon: calendarIcon, title: 'Booking Engine', desc: 'Real-time availability, rate plans, promotions and secure online payment.' },
    { icon: houseIcon, title: 'Property Management (PMS)', desc: 'Front desk, housekeeping, folio billing and night audit in one system.' },
    { icon: globeIcon, title: 'Channel Manager & OTA Sync', desc: 'Two-way inventory and rate sync with major online travel agencies.' },
    { icon: mapPinIcon, title: 'Tour & Itinerary Planner', desc: 'Packages, itineraries, supplier management and agent portals.' },
    { icon: phoneIcon, title: 'Guest Mobile App', desc: 'Digital check-in, room keys, service requests and loyalty rewards.' },
    { icon: wifiIcon, title: 'Smart Room & IoT', desc: 'Connected locks, climate and energy control that improve comfort and cut costs.' },
  ],
  whyTitle: 'Hospitality-Ready, Guest-Obsessed Engineering',
  whyLead: 'Travel systems must be accurate, always available and delightful to use on any device.',
  whyFeats: [
    { icon: clockIcon, title: 'Real-time accuracy', desc: 'Live inventory prevents overbooking and lost revenue.' },
    { icon: globeIcon, title: 'Global from day one', desc: 'Multi-language, multi-currency and regional payment support.' },
    { icon: wifiIcon, title: 'IoT expertise', desc: 'Device-to-cloud know-how for smart-room and energy projects.' },
  ],
  processTitle: 'From Idea to Launch — Travel & Hospitality',
  processSteps: [
    { title: 'Discover', desc: 'Understand your property types, channels, rates and guest journey.' },
    { title: 'Design', desc: 'Design booking flows, back-office tools and integrations.' },
    { title: 'Develop', desc: 'Build and test with sandbox connections to partners and payment providers.' },
    { title: 'Deliver & Support', desc: 'Launch, train staff, and monitor bookings and uptime.' },
  ],
  techStack: ['React', 'Node.js', 'Java', 'Flutter', 'PostgreSQL', 'Redis', 'MQTT', 'Stripe', 'AWS', 'Docker', 'Azure'],
  useCasesTitle: 'Real-World Travel & Hospitality Use Cases',
  useCases: [
    { icon: calendarIcon, tag: 'Hotels', title: 'Direct booking engine with upsell add-ons' },
    { icon: houseIcon, tag: 'Tour Operators', title: 'Package builder with agent portal' },
    { icon: globeIcon, tag: 'Resorts', title: 'Guest app with digital check-in and requests' },
    { icon: mapPinIcon, tag: 'Smart Hotels', title: 'IoT room controls and energy dashboard' },
  ],
  faqs: [
    { q: 'Can you connect to OTAs and channel managers?', a: 'Yes. We build integrations with major OTAs and channel managers so rates and availability stay in sync.' },
    { q: 'Do you build mobile apps for guests?', a: 'Yes — iOS, Android and cross-platform guest apps covering check-in, services, loyalty and notifications.' },
    {
      q: 'Can you add smart-room features to our property?',
      a: 'Our IoT team designs the device layer, gateways and cloud dashboards for smart rooms and energy monitoring.',
    },
  ],
  relatedSlugs: ['ecommerce', 'crm', 'erp'],
}
