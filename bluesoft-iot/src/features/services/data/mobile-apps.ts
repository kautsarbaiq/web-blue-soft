import type { ServiceData } from '../types/service.types'

const phoneIcon = { viewBox: '0 0 24 24', icon: '<rect x="5" y="2" width="14" height="20" rx="2"></rect><path d="M12 18h.01"></path>' }
const layersIcon = {
  viewBox: '0 0 24 24',
  icon: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
}
const targetIcon = { viewBox: '0 0 24 24', icon: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>' }
const briefcaseIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1"></rect>',
}
const rocketIcon = { viewBox: '0 0 24 24', icon: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline>' }
const boltIcon = { viewBox: '0 0 24 24', icon: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>' }
const shieldLockIcon = { viewBox: '0 0 24 24', icon: '<rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>' }
const antennaIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0"></path><circle cx="12" cy="20" r="1"></circle>',
}

export const mobileApps: ServiceData = {
  slug: 'mobile-apps',
  metaTitle: 'Mobile Apps Services — BLUESOFT IOT SDN BHD',
  metaDescription: 'iOS, Android and cross-platform mobile app development by BLUESOFT IOT SDN BHD, Malaysia.',
  heroTag: 'Mobile App Development',
  heroTitlePrefix: 'Mobile Apps People ',
  heroTitleEm: 'Love to Use',
  heroLede:
    'Native and cross-platform iOS and Android apps designed for real-world use — fast, intuitive, secure and ready to scale with your user base.',
  stats: [
    { to: 2, label: 'Platforms: iOS & Android' },
    { to: 1, label: 'Shared codebase option' },
    { to: 2, suffix: '-wk', label: 'Testable builds cadence' },
    { to: 4, suffix: '-stage', label: 'Launch-ready method' },
  ],
  overviewEyebrow: 'Overview',
  overviewTitle: 'From first prototype to app-store launch',
  overviewParagraphs: [
    'Whether you are launching a customer-facing product or equipping your field team, we build mobile apps that feel effortless on the surface and are rock-solid underneath — with offline support, secure sign-in and smooth back-end integration.',
    'We help you choose between native and cross-platform approaches based on performance needs, budget and roadmap, then handle design, development, store submission and post-launch growth.',
  ],
  overviewChecks: ['iOS & Android', 'Cross-platform builds', 'Offline-first design', 'Push notifications', 'Payments & maps', 'App-store release'],
  factsEyebrow: 'At a Glance',
  factsRows: [
    { label: 'Platforms', value: 'iOS, Android, tablets' },
    { label: 'Approach', value: 'Native or cross-platform' },
    { label: 'Back-end', value: 'APIs, cloud & IoT-ready' },
    { label: 'Release', value: 'Store submission handled' },
  ],
  offerEyebrow: 'What We Offer',
  offerTitle: 'Mobile Apps Capabilities',
  offerLead: 'Specialist teams and proven delivery practices, covering everything from the first workshop to long-term evolution.',
  offerCards: [
    { icon: phoneIcon, title: 'iOS Development', desc: 'Polished Swift apps that follow Apple’s design guidelines and take full advantage of device features.' },
    { icon: phoneIcon, title: 'Android Development', desc: 'Kotlin-based apps optimised for the wide range of Android devices your users carry.' },
    { icon: layersIcon, title: 'Cross-Platform Apps', desc: 'React Native and Flutter apps that share one codebase to cut cost and time to market.' },
    { icon: targetIcon, title: 'UI / UX Design', desc: 'Research-led interface design, prototypes and usability testing before development begins.' },
    { icon: briefcaseIcon, title: 'Enterprise & Field Apps', desc: 'Mobile workflows for inspections, sales, logistics and service teams — online or offline.' },
    { icon: rocketIcon, title: 'App Store Launch & Growth', desc: 'Submission, analytics, crash monitoring and iterative releases driven by real usage.' },
  ],
  whyEyebrow: 'Why Bluesoft',
  whyTitle: 'Apps Engineered for Real-World Use',
  whyLead: 'Good mobile apps balance design, performance and security. We treat all three as first-class requirements from the first sprint.',
  whyFeats: [
    { icon: boltIcon, title: 'Fast and fluid', desc: 'Performance budgets and profiling keep screens responsive on mid-range devices.' },
    { icon: shieldLockIcon, title: 'Secure by design', desc: 'Encrypted storage, biometric sign-in and hardened API communication.' },
    { icon: antennaIcon, title: 'Connected to everything', desc: 'Integrates with your back-end, payment gateways, maps and IoT devices.' },
  ],
  techStack: ['Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'React Native', 'Flutter', 'Firebase', 'Node.js', 'GraphQL', 'SQLite', 'Stripe / FPX', 'Push (FCM / APNs)', 'Figma', 'Fastlane'],
  processTitle: 'How We Deliver Mobile Apps',
  processSteps: [
    { title: 'Discover', desc: 'Define users, core journeys and the smallest valuable first release.' },
    { title: 'Design', desc: 'Wireframes and interactive prototypes tested with real users.' },
    { title: 'Build', desc: 'Sprints with installable test builds delivered every two weeks.' },
    { title: 'Launch & Grow', desc: 'Store submission, analytics and continuous improvement after go-live.' },
  ],
  faqEyebrow: 'FAQ',
  faqTitle: 'Frequently Asked Questions',
  faqLead: 'Quick answers to what teams ask us most about Mobile Apps.',
  faqs: [
    {
      q: 'Should we build native or cross-platform?',
      a: 'Cross-platform (Flutter or React Native) is often the best fit for speed and budget. Native is recommended for heavy graphics, advanced hardware access or platform-specific experiences. We advise based on your requirements.',
    },
    { q: 'Can the app work offline?', a: 'Yes. We design offline-first flows with local storage and background sync so users stay productive without a connection.' },
    { q: 'Do you handle App Store and Google Play submission?', a: 'We manage store listings, compliance checks, builds and submission, and support you through review feedback.' },
    { q: 'Can you connect the app to our existing systems?', a: 'Yes. We build or extend the APIs your app needs and integrate with ERP, CRM, payments and IoT platforms.' },
  ],
  relatedSlugs: ['custom-software', 'iot-platforms', 'cloud-devops'],
}
