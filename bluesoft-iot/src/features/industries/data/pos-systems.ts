import type { IndustryData } from '../types/industry.types'

const creditCardIcon = { viewBox: '0 0 24 24', icon: '<rect x="1" y="4" width="22" height="16" rx="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line>' }
const boxIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>',
}
const gridIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect>',
}
const giftIcon = {
  viewBox: '0 0 24 24',
  icon: '<polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>',
}
const cloudIcon = { viewBox: '0 0 24 24', icon: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>' }
const layersIcon = {
  viewBox: '0 0 24 24',
  icon: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
}
const boltIcon = { viewBox: '0 0 24 24', icon: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>' }
const settingsSunIcon = {
  viewBox: '0 0 24 24',
  icon: '<circle cx="12" cy="12" r="3"></circle><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"></path>',
}
const reportsIcon = {
  viewBox: '0 0 24 24',
  icon: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>',
}

export const posSystems: IndustryData = {
  slug: 'pos-systems',
  metaTitle: 'POS Systems Software Development | BLUESOFT IOT SDN BHD',
  metaDescription:
    'Fast, reliable point-of-sale software for shops, cafés, restaurants and multi-outlet chains — with inventory, payments, loyalty and cloud reporting built in.',
  heroIcon: creditCardIcon,
  heroTag: 'Point-of-Sale Systems',
  heroTitlePrefix: 'Modern POS for ',
  heroTitleEm: 'Retail & Restaurants',
  heroLede:
    'Fast, reliable point-of-sale software for shops, cafés, restaurants and multi-outlet chains — with inventory, payments, loyalty and cloud reporting built in.',
  stats: [
    { to: 25, suffix: '+', label: 'Projects Delivered' },
    { to: 8, suffix: '+', label: 'Expert Engineers' },
    { to: 15, suffix: '+', label: 'Years of Experience' },
    { to: 9, suffix: '/10', label: 'Client Satisfaction' },
  ],
  overviewEyebrow: 'Point-of-Sale Systems',
  overviewTitle: 'Sell Faster, Count Accurately, Manage Every Outlet',
  overviewParagraphs: [
    'A POS is the heartbeat of a retail or F&B business. It must be quick at the counter, accurate with stock and prices, and still work when the internet drops.',
    'Bluesoft IoT builds touch-friendly POS applications with offline mode, hardware integration (printers, scanners, cash drawers, card terminals) and cloud back offices that give owners a live view of every outlet.',
  ],
  overviewChecks: ['Offline-capable checkout', 'Printer, scanner & terminal support', 'Multi-outlet cloud back office', 'Loyalty, promotions & e-wallets'],
  modulesTitle: 'POS Features and Modules',
  modulesLead: 'Configurable for retail, F&B, salons, pharmacies and more.',
  modules: [
    { icon: creditCardIcon, title: 'Touch POS & Payments', desc: 'Barcode checkout, split bills, discounts, cards, QR and e-wallet payments.' },
    { icon: boxIcon, title: 'Inventory & Purchasing', desc: 'Stock counts, transfers, supplier orders and low-stock alerts.' },
    { icon: gridIcon, title: 'Restaurant & Table Service', desc: 'Table maps, kitchen display, modifiers and order routing.' },
    { icon: giftIcon, title: 'Loyalty & Promotions', desc: 'Points, vouchers, member tiers and campaign rules.' },
    { icon: cloudIcon, title: 'Multi-outlet Cloud Back Office', desc: 'Central pricing, user roles, reports and real-time sales monitoring.' },
    { icon: layersIcon, title: 'ERP & Accounting Integration', desc: 'Automatic sync with accounting, e-invoicing and e-commerce channels.' },
  ],
  whyTitle: 'Reliable at the Counter, Insightful in the Back Office',
  whyLead: 'We design around busy-hour speed and the realities of shop-floor connectivity.',
  whyFeats: [
    { icon: boltIcon, title: 'Fast & resilient', desc: 'Offline mode keeps sales flowing and syncs automatically.' },
    { icon: settingsSunIcon, title: 'Hardware friendly', desc: 'Works with receipt printers, scanners, scales and card terminals.' },
    { icon: reportsIcon, title: 'Owner insights', desc: 'Live dashboards for sales, margins and staff performance.' },
  ],
  processTitle: 'From Idea to Launch — POS Systems',
  processSteps: [
    { title: 'Discover', desc: 'Review your outlets, menu / catalogue, hardware and payment methods.' },
    { title: 'Design', desc: 'Design counter workflows, roles and back-office reporting.' },
    { title: 'Develop', desc: 'Build, test with real hardware and pilot in one outlet.' },
    { title: 'Deliver & Support', desc: 'Roll out across branches with training and support.' },
  ],
  techStack: ['Flutter', 'React', 'Electron', 'Node.js', 'SQLite', 'PostgreSQL', 'ESC/POS', 'Stripe', 'AWS', 'Docker'],
  useCasesTitle: 'Real-World POS Systems Use Cases',
  useCases: [
    { icon: creditCardIcon, tag: 'Retail Shops', title: 'Barcode POS with loyalty and stock sync' },
    { icon: boxIcon, tag: 'Cafés', title: 'Quick-service POS with kitchen display' },
    { icon: gridIcon, tag: 'Restaurants', title: 'Table service with split bills' },
    { icon: giftIcon, tag: 'Chains', title: 'Central menu and price control' },
  ],
  faqs: [
    { q: 'Does the POS work offline?', a: 'Yes. Sales are stored locally and synchronised when the connection returns.' },
    {
      q: 'Which devices and hardware are supported?',
      a: 'Tablets, desktops and touch terminals, with common receipt printers, scanners, cash drawers and card terminals.',
    },
    { q: 'Can it connect to our ERP or accounting software?', a: 'Yes, through APIs and scheduled sync, including e-invoicing where required.' },
  ],
  relatedSlugs: ['erp', 'ecommerce', 'sales-applications'],
}
