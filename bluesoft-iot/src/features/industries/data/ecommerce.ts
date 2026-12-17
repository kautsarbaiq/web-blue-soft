import type { IndustryData } from '../types/industry.types'

const cartIcon = {
  viewBox: '0 0 24 24',
  icon: '<circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>',
}
const searchIcon = { viewBox: '0 0 24 24', icon: '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>' }
const creditCardIcon = { viewBox: '0 0 24 24', icon: '<rect x="1" y="4" width="22" height="16" rx="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line>' }
const b2bPortalIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="2" y="7" width="20" height="14" rx="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>',
}
const fulfilmentIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>',
}
const barsIcon = {
  viewBox: '0 0 24 24',
  icon: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>',
}
const boltIcon = { viewBox: '0 0 24 24', icon: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>' }
const layersIcon = {
  viewBox: '0 0 24 24',
  icon: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
}
const shieldCheckIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline>',
}

export const ecommerce: IndustryData = {
  slug: 'ecommerce',
  metaTitle: 'E-commerce (B2B & B2C) Software Development | BLUESOFT IOT SDN BHD',
  metaDescription:
    'From consumer storefronts to complex B2B ordering portals, we build fast, scalable e-commerce platforms with smart search, flexible pricing and seamless payment and logistics integrations.',
  heroIcon: cartIcon,
  heroTag: 'E-commerce Development',
  heroTitlePrefix: 'High-Converting Commerce Platforms for ',
  heroTitleEm: 'B2B & B2C',
  heroLede:
    'From consumer storefronts to complex B2B ordering portals, we build fast, scalable e-commerce platforms with smart search, flexible pricing and seamless payment and logistics integrations.',
  stats: [
    { to: 25, suffix: '+', label: 'Projects Delivered' },
    { to: 8, suffix: '+', label: 'Expert Engineers' },
    { to: 15, suffix: '+', label: 'Years of Experience' },
    { to: 9, suffix: '/10', label: 'Client Satisfaction' },
  ],
  overviewEyebrow: 'E-commerce Development',
  overviewTitle: 'Commerce Experiences That Turn Visitors into Customers',
  overviewParagraphs: [
    'Great e-commerce is a mix of fast pages, effortless discovery and a frictionless checkout. Bluesoft IoT builds custom storefronts and marketplaces that are tuned for performance and conversion on every device.',
    'For B2B sellers we add what off-the-shelf tools often lack: contract pricing, approval workflows, quotations, bulk ordering and ERP synchronisation.',
  ],
  overviewChecks: ['B2C storefronts & marketplaces', 'B2B portals with custom price lists', 'Payment gateway & courier integration', 'Mobile-first, SEO-ready builds'],
  modulesTitle: 'E-commerce Capabilities',
  modulesLead: 'Everything needed to launch, run and grow an online selling business.',
  modules: [
    { icon: cartIcon, title: 'Storefront & Product Catalogue', desc: 'Rich product pages, variants, bundles, filters and merchandising tools.' },
    { icon: searchIcon, title: 'Smart Search & Recommendations', desc: 'Fast faceted search and AI-driven recommendations that increase basket size.' },
    { icon: creditCardIcon, title: 'Checkout & Payments', desc: 'Secure one-page checkout, wallets, instalments and local payment methods.' },
    { icon: b2bPortalIcon, title: 'B2B Ordering Portal', desc: 'Account hierarchies, negotiated pricing, quotes, reorders and credit-limit controls.' },
    { icon: fulfilmentIcon, title: 'Order, Inventory & Fulfilment', desc: 'Real-time stock, multi-warehouse allocation and courier label automation.' },
    { icon: barsIcon, title: 'Analytics & Marketing Tools', desc: 'Conversion funnels, campaigns, coupons, loyalty and abandoned-cart recovery.' },
  ],
  whyTitle: 'Commerce Engineering That Scales with You',
  whyLead: 'We design for traffic spikes, catalogue growth and the integrations your business depends on.',
  whyFeats: [
    { icon: boltIcon, title: 'Performance driven', desc: 'Optimised front ends, caching and CDN delivery for fast page loads.' },
    { icon: layersIcon, title: 'Integration ready', desc: 'ERP, CRM, accounting, payment and shipping connections out of the box.' },
    { icon: shieldCheckIcon, title: 'Secure transactions', desc: 'PCI-aware design, fraud checks and protected customer data.' },
  ],
  processTitle: 'From Idea to Launch — E-commerce (B2B & B2C)',
  processSteps: [
    { title: 'Discover', desc: 'Understand your customers, catalogue, channels and operational constraints.' },
    { title: 'Design', desc: 'Design storefront journeys, admin tools and integration architecture.' },
    { title: 'Develop', desc: 'Build, integrate and load-test with iterative demos every sprint.' },
    { title: 'Deliver & Support', desc: 'Launch, monitor conversion and keep optimising with data.' },
  ],
  techStack: ['React', 'Next.js', 'Node.js', 'Laravel', 'Odoo', 'Elasticsearch', 'Redis', 'PostgreSQL', 'Stripe', 'AWS', 'Docker'],
  useCasesTitle: 'Real-World E-commerce (B2B & B2C) Use Cases',
  useCases: [
    { icon: cartIcon, tag: 'D2C Brand', title: 'Custom storefront with subscriptions and loyalty' },
    { icon: searchIcon, tag: 'Wholesale', title: 'B2B reorder portal linked to ERP stock' },
    { icon: creditCardIcon, tag: 'Marketplace', title: 'Multi-vendor platform with commission engine' },
    { icon: b2bPortalIcon, tag: 'Omnichannel', title: 'Unified inventory across online and retail' },
  ],
  faqs: [
    {
      q: 'Do you build on platforms like Shopify or Odoo, or fully custom?',
      a: 'Both. We help you choose the right approach, then build custom storefronts, extend platforms, or integrate them with your back-office systems.',
    },
    {
      q: 'Can you handle B2B-specific needs?',
      a: 'Yes — contract pricing, quotations, multi-user company accounts, approval workflows and ERP sync are common parts of our B2B builds.',
    },
    {
      q: 'Will the site be fast and SEO-friendly?',
      a: 'Performance and SEO are built into our architecture: server-side rendering, image optimisation, structured data and clean URLs.',
    },
  ],
  relatedSlugs: ['pos-systems', 'logistics-supply-chain', 'erp'],
}
