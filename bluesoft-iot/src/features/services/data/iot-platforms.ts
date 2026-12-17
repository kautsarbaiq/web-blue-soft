import type { ServiceData } from '../types/service.types'

const antennaIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0"></path><circle cx="12" cy="20" r="1"></circle>',
}
const gridIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"></path>',
}
const cloudIcon = { viewBox: '0 0 24 24', icon: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>' }
const chartIcon = { viewBox: '0 0 24 24', icon: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>' }
const alertIcon = { viewBox: '0 0 24 24', icon: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path>' }
const refreshIcon = {
  viewBox: '0 0 24 24',
  icon: '<polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>',
}
const linkIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>',
}
const shieldCheckIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline>',
}
const aiChipIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="3" y="8" width="18" height="12" rx="3"></rect><path d="M12 8V4"></path><circle cx="12" cy="3" r="1"></circle><circle cx="8.5" cy="14" r="1.2"></circle><circle cx="15.5" cy="14" r="1.2"></circle>',
}

export const iotPlatforms: ServiceData = {
  slug: 'iot-platforms',
  metaTitle: 'IoT Platforms Services — BLUESOFT IOT SDN BHD',
  metaDescription: 'IoT platform development: device connectivity, gateways, cloud ingestion, dashboards and alerts by BLUESOFT IOT SDN BHD.',
  heroTag: 'IoT Platform Engineering',
  heroTitlePrefix: 'Connect Devices, Data and ',
  heroTitleEm: 'Decisions',
  heroLede: 'End-to-end IoT platforms — from sensors and gateways to cloud dashboards and alerts — built for reliable, secure, real-time operations at scale.',
  stats: [
    { to: 3, suffix: '-tier', label: 'Device · Edge · Cloud' },
    { to: 1, label: 'Unified live dashboard' },
    { to: 24, suffix: '/7', label: 'Monitoring & alerting' },
    { to: 4, suffix: '-stage', label: 'Delivery method' },
  ],
  overviewEyebrow: 'Overview',
  overviewTitle: 'From the sensor on the factory floor to the dashboard on your phone',
  overviewParagraphs: [
    'IoT projects succeed when every layer works together: devices, connectivity, data pipelines, cloud services and user-facing applications. We design and build all of them as one coherent platform.',
    'Our engineers work across protocols, hardware vendors and cloud providers, so you get a vendor-neutral architecture that is secure, observable and ready to grow from a pilot to thousands of devices.',
  ],
  overviewChecks: ['Device connectivity', 'Edge gateways', 'Real-time ingestion', 'Dashboards & alerts', 'Remote device management', 'End-to-end security'],
  factsEyebrow: 'At a Glance',
  factsRows: [
    { label: 'Protocols', value: 'MQTT, HTTP, LoRaWAN, Modbus, BLE' },
    { label: 'Cloud', value: 'AWS, Azure, GCP or private' },
    { label: 'Scale', value: 'Pilot to thousands of devices' },
    { label: 'Security', value: 'Device identity & encrypted transport' },
  ],
  offerEyebrow: 'What We Offer',
  offerTitle: 'IoT Platforms Capabilities',
  offerLead: 'Specialist teams and proven delivery practices, covering everything from the first workshop to long-term evolution.',
  offerCards: [
    { icon: antennaIcon, title: 'Device Connectivity', desc: 'Reliable onboarding and communication for sensors, meters, trackers and industrial equipment.' },
    { icon: gridIcon, title: 'Edge Computing & Gateways', desc: 'Local processing and buffering that keeps operations running when networks do not.' },
    { icon: cloudIcon, title: 'IoT Cloud Platform', desc: 'Scalable ingestion, storage and rules engines for high-volume time-series data.' },
    { icon: chartIcon, title: 'Dashboards & Mobile Apps', desc: 'Live monitoring, maps, reports and control interfaces for operators and managers.' },
    { icon: alertIcon, title: 'Alerts & Automation', desc: 'Threshold, anomaly and predictive alerts that trigger the right action automatically.' },
    { icon: refreshIcon, title: 'OTA Updates & Fleet Management', desc: 'Remote configuration, firmware updates and health monitoring across your device fleet.' },
  ],
  whyEyebrow: 'Why Bluesoft',
  whyTitle: 'Device-to-Cloud Expertise Under One Roof',
  whyLead: 'Because we build the firmware integrations, cloud back-end and applications ourselves, there are no hand-off gaps between layers.',
  whyFeats: [
    { icon: linkIcon, title: 'Protocol-agnostic', desc: 'Integrate mixed fleets from multiple hardware vendors.' },
    { icon: shieldCheckIcon, title: 'Secure from the start', desc: 'Device identity, encrypted channels and access control throughout.' },
    { icon: aiChipIcon, title: 'AI-ready data', desc: 'Clean sensor data pipelines ready for analytics and machine learning.' },
  ],
  techStack: ['MQTT', 'LoRaWAN', 'BLE', 'Modbus', 'Node-RED', 'Raspberry Pi', 'ESP32', 'AWS IoT Core', 'Azure IoT Hub', 'InfluxDB', 'TimescaleDB', 'Grafana', 'Kafka', 'Docker'],
  processTitle: 'How We Deliver IoT Platforms',
  processSteps: [
    { title: 'Discover', desc: 'Define devices, data, environment and the decisions the data should drive.' },
    { title: 'Prototype', desc: 'Connect pilot devices and prove the data flow end to end.' },
    { title: 'Build the Platform', desc: 'Scale ingestion, dashboards, alerts and fleet management.' },
    { title: 'Deploy & Operate', desc: 'Roll out, monitor and support the fleet in production.' },
  ],
  faqEyebrow: 'FAQ',
  faqTitle: 'Frequently Asked Questions',
  faqLead: 'Quick answers to what teams ask us most about IoT Platforms.',
  faqs: [
    { q: 'Do you supply the hardware?', a: 'We are hardware-agnostic. We can integrate your existing devices or advise on suitable sensors and gateways from trusted vendors for your environment.' },
    { q: 'Can the system work with unreliable connectivity?', a: 'Yes. Edge gateways buffer and process data locally, then sync when the network returns, so no data is lost.' },
    {
      q: 'How do you secure IoT devices?',
      a: 'Each device gets a unique identity, communicates over encrypted channels and is managed through role-based access, with remote update capability for patches.',
    },
    { q: 'Can we start with a small pilot?', a: 'Yes. We recommend a focused pilot that proves value, then scale the same architecture to your full deployment.' },
  ],
  relatedSlugs: ['data-engineering', 'ai-machine-learning', 'cloud-devops'],
}
