import type { IndustryData } from '../types/industry.types'

const truckIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle>',
}
const boxIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>',
}
const mapPinIcon = { viewBox: '0 0 24 24', icon: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>' }
const wifiIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0"></path><circle cx="12" cy="20" r="1"></circle>',
}
const phoneIcon = { viewBox: '0 0 24 24', icon: '<rect x="5" y="2" width="14" height="20" rx="2"></rect><path d="M12 18h.01"></path>' }
const reportsIcon = {
  viewBox: '0 0 24 24',
  icon: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>',
}
const targetIcon = { viewBox: '0 0 24 24', icon: '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>' }
const layersIcon = {
  viewBox: '0 0 24 24',
  icon: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
}

export const logisticsSupplyChain: IndustryData = {
  slug: 'logistics-supply-chain',
  metaTitle: 'Logistics & Supply Chain Software Development | BLUESOFT IOT SDN BHD',
  metaDescription:
    'Transport management, warehouse operations, fleet tracking and supplier collaboration — connected with IoT and analytics to cut delays, costs and blind spots.',
  heroIcon: truckIcon,
  heroTag: 'Logistics & Supply Chain Software',
  heroTitlePrefix: 'End-to-End Visibility for ',
  heroTitleEm: 'Logistics & Supply Chain',
  heroLede:
    'Transport management, warehouse operations, fleet tracking and supplier collaboration — connected with IoT and analytics to cut delays, costs and blind spots.',
  stats: [
    { to: 25, suffix: '+', label: 'Projects Delivered' },
    { to: 8, suffix: '+', label: 'Expert Engineers' },
    { to: 15, suffix: '+', label: 'Years of Experience' },
    { to: 9, suffix: '/10', label: 'Client Satisfaction' },
  ],
  overviewEyebrow: 'Logistics & Supply Chain Software',
  overviewTitle: 'See Every Shipment, Every Step, in Real Time',
  overviewParagraphs: [
    'Modern supply chains span suppliers, warehouses, carriers and customers. Without a shared view, delays are discovered too late and costs creep up.',
    'Bluesoft IoT combines software and connected devices — GPS trackers, temperature sensors, RFID and barcode scanners — to build platforms that automate planning, execution and reporting.',
  ],
  overviewChecks: ['TMS, WMS and fleet modules', 'GPS & IoT sensor integration', 'Route and load optimisation', 'Customer tracking portals'],
  modulesTitle: 'Logistics & Supply Chain Modules',
  modulesLead: 'Digitise planning, warehousing, transport and last-mile delivery.',
  modules: [
    { icon: truckIcon, title: 'Transport Management (TMS)', desc: 'Order intake, carrier allocation, freight costing and shipment status.' },
    { icon: boxIcon, title: 'Warehouse Management (WMS)', desc: 'Receiving, put-away, picking, packing and cycle counts with scanners.' },
    { icon: mapPinIcon, title: 'Fleet & Live Tracking', desc: 'GPS tracking, geofencing, driver behaviour and maintenance schedules.' },
    { icon: wifiIcon, title: 'IoT Cold-chain Monitoring', desc: 'Temperature and humidity sensors with instant out-of-range alerts.' },
    { icon: phoneIcon, title: 'Driver & Proof-of-Delivery App', desc: 'Task lists, navigation, e-signature and photo proof of delivery.' },
    { icon: reportsIcon, title: 'Supply Chain Analytics', desc: 'On-time performance, cost per route and demand forecasting.' },
  ],
  whyTitle: 'Where Software Meets Connected Devices',
  whyLead: 'Our IoT heritage means the data feeding your dashboards is accurate, timely and automated.',
  whyFeats: [
    { icon: wifiIcon, title: 'Device-to-cloud expertise', desc: 'Reliable telemetry from trackers, sensors and gateways.' },
    { icon: targetIcon, title: 'Optimisation engines', desc: 'Smarter routes and loads reduce fuel and idle time.' },
    { icon: layersIcon, title: 'Partner integration', desc: 'EDI, APIs and portals for carriers, suppliers and customers.' },
  ],
  processTitle: 'From Idea to Launch — Logistics & Supply Chain',
  processSteps: [
    { title: 'Discover', desc: 'Map flows from supplier to customer and identify delays and cost drivers.' },
    { title: 'Design', desc: 'Design workflows, device layer and integration architecture.' },
    { title: 'Develop', desc: 'Build apps and dashboards, pilot with live shipments.' },
    { title: 'Deliver & Support', desc: 'Scale across routes and sites with ongoing support.' },
  ],
  techStack: ['Python', 'Node.js', 'React', 'Flutter', 'MQTT', 'PostgreSQL', 'TimescaleDB', 'Google Maps API', 'Kafka', 'AWS', 'Docker'],
  useCasesTitle: 'Real-World Logistics & Supply Chain Use Cases',
  useCases: [
    { icon: truckIcon, tag: 'Freight', title: 'TMS with carrier bidding and live status' },
    { icon: boxIcon, tag: 'Warehousing', title: 'WMS with barcode picking' },
    { icon: mapPinIcon, tag: 'Cold Chain', title: 'Sensor monitoring with compliance reports' },
    { icon: wifiIcon, tag: 'Last Mile', title: 'Driver app with route optimisation' },
  ],
  faqs: [
    { q: 'Can you integrate GPS trackers and sensors?', a: 'Yes. We integrate common tracker and sensor hardware, or help specify devices that fit your needs.' },
    { q: 'Do you build mobile apps for drivers and warehouse staff?', a: 'Yes — native or cross-platform apps with offline support for patchy connectivity.' },
    { q: 'Can this connect to our ERP?', a: 'Yes, through APIs or middleware so orders, stock and invoices stay in sync.' },
  ],
  relatedSlugs: ['erp', 'ecommerce', 'energy-utilities'],
}
