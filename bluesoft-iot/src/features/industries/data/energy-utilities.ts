import type { IndustryData } from '../types/industry.types'

const boltIcon = { viewBox: '0 0 24 24', icon: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>' }
const wifiIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0"></path><circle cx="12" cy="20" r="1"></circle>',
}
const pulseIcon = { viewBox: '0 0 24 24', icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>' }
const sunIcon = {
  viewBox: '0 0 24 24',
  icon: '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>',
}
const robotIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="3" y="8" width="18" height="12" rx="3"></rect><path d="M12 8V4"></path><circle cx="12" cy="3" r="1"></circle><circle cx="8.5" cy="14" r="1.2"></circle><circle cx="15.5" cy="14" r="1.2"></circle>',
}
const creditCardIcon = { viewBox: '0 0 24 24', icon: '<rect x="1" y="4" width="22" height="16" rx="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line>' }
const reportsIcon = {
  viewBox: '0 0 24 24',
  icon: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>',
}
const shieldCheckIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline>',
}

export const energyUtilities: IndustryData = {
  slug: 'energy-utilities',
  metaTitle: 'Energy & Utilities Software Development | BLUESOFT IOT SDN BHD',
  metaDescription:
    'IoT-enabled metering, asset monitoring, renewable-energy dashboards and utility billing platforms that improve efficiency, reliability and sustainability.',
  heroIcon: boltIcon,
  heroTag: 'Energy & Utilities Software',
  heroTitlePrefix: 'Smart Monitoring & Management for ',
  heroTitleEm: 'Energy & Utilities',
  heroLede:
    'IoT-enabled metering, asset monitoring, renewable-energy dashboards and utility billing platforms that improve efficiency, reliability and sustainability.',
  stats: [
    { to: 25, suffix: '+', label: 'Projects Delivered' },
    { to: 8, suffix: '+', label: 'Expert Engineers' },
    { to: 15, suffix: '+', label: 'Years of Experience' },
    { to: 9, suffix: '/10', label: 'Client Satisfaction' },
  ],
  overviewEyebrow: 'Energy & Utilities Software',
  overviewTitle: 'Turn Meter and Sensor Data into Operational Advantage',
  overviewParagraphs: [
    'Utilities and energy producers are moving from periodic readings to continuous data. Smart meters, sensors and SCADA feeds create opportunities for better planning, faster fault response and lower losses.',
    'Bluesoft IoT builds the data pipelines, analytics and customer-facing portals needed to make that data useful — from a single solar site to a distributed network.',
  ],
  overviewChecks: ['Smart-meter data collection (AMI)', 'Real-time asset monitoring', 'Solar & renewable dashboards', 'Utility billing and customer portals'],
  modulesTitle: 'Energy & Utility Solutions',
  modulesLead: 'End-to-end platforms from device to dashboard to invoice.',
  modules: [
    { icon: wifiIcon, title: 'Smart Metering Platform', desc: 'Collect, validate and store meter data from electricity, water and gas devices.' },
    { icon: pulseIcon, title: 'Asset Monitoring & Alerts', desc: 'Condition monitoring with thresholds, alarms and maintenance triggers.' },
    { icon: sunIcon, title: 'Renewable Energy Dashboards', desc: 'Solar and battery performance, yield, uptime and carbon reporting.' },
    { icon: robotIcon, title: 'Predictive Maintenance', desc: 'Machine-learning models that anticipate equipment faults.' },
    { icon: creditCardIcon, title: 'Utility Billing & Portals', desc: 'Tariffs, invoices, payments and consumer usage insights.' },
    { icon: reportsIcon, title: 'Energy Management & ESG', desc: 'Consumption analytics, benchmarking and sustainability reports.' },
  ],
  whyTitle: 'IoT-Native Engineering for Critical Infrastructure',
  whyLead: 'Reliable data and secure connectivity are the foundation of every utility platform we deliver.',
  whyFeats: [
    { icon: wifiIcon, title: 'Device-to-cloud depth', desc: 'Gateways, protocols and telemetry pipelines built for reliability.' },
    { icon: shieldCheckIcon, title: 'Secure by design', desc: 'Network segmentation, device identity and encrypted channels.' },
    { icon: reportsIcon, title: 'Actionable analytics', desc: 'Dashboards and alerts engineered for operators, not just engineers.' },
  ],
  processTitle: 'From Idea to Launch — Energy & Utilities',
  processSteps: [
    { title: 'Discover', desc: 'Assess assets, devices, protocols and reporting needs.' },
    { title: 'Design', desc: 'Design the device layer, data platform and dashboards.' },
    { title: 'Develop', desc: 'Pilot with a subset of sites and devices, then iterate.' },
    { title: 'Deliver & Support', desc: 'Roll out at scale with monitoring and managed support.' },
  ],
  techStack: ['MQTT', 'Modbus', 'OPC UA', 'Python', 'TimescaleDB', 'InfluxDB', 'Grafana', 'React', 'Kafka', 'AWS IoT', 'Azure IoT'],
  useCasesTitle: 'Real-World Energy & Utilities Use Cases',
  useCases: [
    { icon: wifiIcon, tag: 'Solar Farms', title: 'Performance dashboard with fault alerts' },
    { icon: pulseIcon, tag: 'Water Utilities', title: 'Leak detection from smart-meter data' },
    { icon: sunIcon, tag: 'Factories', title: 'Energy monitoring and cost allocation' },
    { icon: robotIcon, tag: 'Municipal', title: 'Citywide metering and billing portal' },
  ],
  faqs: [
    {
      q: 'Which protocols and devices do you support?',
      a: 'Common industrial and IoT protocols such as MQTT, Modbus and OPC UA, plus vendor APIs for popular meters and inverters.',
    },
    {
      q: 'Can you add AI forecasting?',
      a: 'Yes — load forecasting, anomaly detection and predictive maintenance models are part of our data science offering.',
    },
    { q: 'Is the platform secure for critical infrastructure?', a: 'We apply device authentication, encrypted transport, network segmentation and thorough monitoring.' },
  ],
  relatedSlugs: ['logistics-supply-chain', 'telecommunications', 'erp'],
}
