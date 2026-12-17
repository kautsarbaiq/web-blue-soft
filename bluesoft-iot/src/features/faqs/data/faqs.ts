import { company } from '@/config/company'

export type FaqCategory = 'general' | 'services' | 'process' | 'pricing' | 'security' | 'support'

export interface FaqCategoryMeta {
  key: FaqCategory
  label: string
}

export interface FaqEntry {
  id: number
  category: FaqCategory
  question: string
  answer: string
}

export const faqCategories: FaqCategoryMeta[] = [
  { key: 'general', label: 'General' },
  { key: 'services', label: 'Services & Solutions' },
  { key: 'process', label: 'Process & Timelines' },
  { key: 'pricing', label: 'Pricing & Engagement' },
  { key: 'security', label: 'Technology & Security' },
  { key: 'support', label: 'Support & Maintenance' },
]

export const faqs: FaqEntry[] = [
  {
    id: 1,
    category: 'general',
    question: 'What does Bluesoft IoT Sdn Bhd do?',
    answer:
      'We are a Malaysian software development company building AI, IoT, cloud and mobile solutions. Our teams of engineers, designers and data scientists take products from first idea through design, development, launch and long-term support.',
  },
  {
    id: 2,
    category: 'general',
    question: 'Who do you work with?',
    answer:
      'We work with start-ups, SMEs and enterprises in Malaysia and across the region, in industries such as manufacturing, logistics, retail, healthcare, agriculture and smart buildings. If you have a technology problem worth solving, we are happy to talk.',
  },
  {
    id: 3,
    category: 'general',
    question: 'Where are you based and do you work remotely?',
    answer:
      'Our team is based in Malaysia. We work with clients on-site and remotely, using video calls, shared boards and regular demos so distance is never a barrier to close collaboration.',
  },
  {
    id: 4,
    category: 'general',
    question: 'What are your business hours?',
    answer:
      'We are available Monday to Friday, 9:00 – 18:00 (Malaysia time). Messages sent outside these hours are answered on the next business day.',
  },
  {
    id: 5,
    category: 'services',
    question: 'Which services do you offer?',
    answer:
      'Our core services are custom software development, AI and machine learning, IoT and edge solutions, cloud and DevOps, mobile app development, and data engineering and analytics. You can see the full list under Services in the main menu.',
  },
  {
    id: 6,
    category: 'services',
    question: 'Can you add AI to our existing system?',
    answer:
      'Yes. Many of our projects add AI capabilities — such as predictions, chatbots, document understanding or computer vision — to software you already run. We start by reviewing your current system and data, then recommend the smallest change that delivers real value.',
  },
  {
    id: 7,
    category: 'services',
    question: 'Do you build IoT hardware as well as software?',
    answer:
      'We design the full IoT stack: sensors and gateway integration, device firmware and edge AI, secure connectivity (for example MQTT), cloud platforms and dashboards. For custom hardware manufacturing we work with trusted partners and manage the integration for you.',
  },
  {
    id: 8,
    category: 'services',
    question: 'Can you take over or modernise a legacy application?',
    answer:
      'Yes. We begin with a technical audit covering code quality, architecture, security and hosting. From there we propose a path — refactor, re-platform or rebuild in phases — so your business keeps running throughout.',
  },
  {
    id: 9,
    category: 'services',
    question: 'Do you build mobile apps for both iOS and Android?',
    answer:
      'Yes. We deliver native and cross-platform apps, choosing the approach that fits your budget, performance needs and timeline. Offline support, push notifications and secure integration with your back-end systems are all part of our standard toolkit.',
  },
  {
    id: 10,
    category: 'process',
    question: 'How does a project with Bluesoft work?',
    answer:
      'We follow a simple four-stage method: discover and plan, design, build and test, then launch and improve. You get a dedicated project lead, short development cycles and regular demos, so you always see progress and can steer priorities.',
  },
  {
    id: 11,
    category: 'process',
    question: 'How long does a typical project take?',
    answer:
      'It depends on scope. A focused prototype or proof of concept can often be ready in a few weeks, while full platforms are usually delivered in phases over several months. After discovery we provide a realistic timeline with clear milestones.',
  },
  {
    id: 12,
    category: 'process',
    question: 'How do we stay informed during development?',
    answer:
      'You will have a named project lead, a shared project board, scheduled sprint reviews and a direct channel to the team. Nothing is a surprise — you see working software regularly, not only at the end.',
  },
  {
    id: 13,
    category: 'process',
    question: 'What do you need from us to get started?',
    answer:
      'A short description of your goals, the users and systems involved, and any existing documents or data. If you are not sure yet, that is fine — we run a discovery session to turn ideas into a clear scope.',
  },
  {
    id: 14,
    category: 'pricing',
    question: 'How much does a project cost?',
    answer:
      'Cost depends on scope, complexity, integrations and timeline, so we do not publish one-size-fits-all prices. After a free initial consultation we provide a transparent estimate with a breakdown of what is included.',
  },
  {
    id: 15,
    category: 'pricing',
    question: 'What engagement models do you offer?',
    answer:
      'We offer fixed-scope projects, time-and-materials engagements and dedicated team arrangements. We will recommend the model that best matches how clearly your requirements are defined and how much flexibility you need.',
  },
  {
    id: 16,
    category: 'pricing',
    question: 'Do you offer a free consultation or proof of concept?',
    answer:
      'Yes, the first consultation is free. For ideas that need validation, we can propose a small, time-boxed proof of concept so you can test value and feasibility before committing to a larger build.',
  },
  {
    id: 17,
    category: 'pricing',
    question: 'Who owns the source code and intellectual property?',
    answer:
      'Unless agreed otherwise in the contract, you own the custom work we create for you once it is paid for. We document ownership, licences and any third-party or open-source components clearly in the agreement.',
  },
  {
    id: 18,
    category: 'security',
    question: 'Which technologies do you work with?',
    answer:
      'Our stack includes Python, Java, .NET Core, React, Node.js, Flutter, PostgreSQL, Docker, Kubernetes, TensorFlow and MQTT, running on AWS, Microsoft Azure and other major clouds. We choose tools to fit your problem and your team, not the other way round.',
  },
  {
    id: 19,
    category: 'security',
    question: 'How do you keep our data and systems secure?',
    answer:
      'Security is designed in from day one: encryption in transit and at rest, role-based and least-privilege access, secure coding practices, code reviews and automated dependency and vulnerability scanning in our pipelines.',
  },
  {
    id: 20,
    category: 'security',
    question: 'Do you consider Malaysian data-protection requirements?',
    answer:
      "Yes. We design systems with data minimisation, access control and retention in mind, and we take Malaysia's Personal Data Protection Act (PDPA) into account. For regulated sectors we align with your compliance team's requirements.",
  },
  {
    id: 21,
    category: 'security',
    question: 'Will you sign an NDA?',
    answer:
      'Of course. We are happy to sign a non-disclosure agreement before you share any confidential information, and we limit access to project details to the people who need it.',
  },
  {
    id: 22,
    category: 'security',
    question: 'Can the solution integrate with our current tools?',
    answer:
      'Yes. We regularly integrate with ERP, CRM, payment, messaging and cloud services through secure APIs, and we can build connectors where an API does not yet exist.',
  },
  {
    id: 23,
    category: 'support',
    question: 'What happens after launch?',
    answer:
      'Launch is the beginning, not the end. We monitor the release, fix issues quickly and, if you wish, continue with a support and improvement plan covering updates, new features and performance tuning.',
  },
  {
    id: 24,
    category: 'support',
    question: 'Do you offer maintenance and support plans?',
    answer:
      'Yes. Plans can include bug fixes, security patches, infrastructure monitoring, backups and a set number of improvement hours each month. Terms and response times are agreed in writing.',
  },
  {
    id: 25,
    category: 'support',
    question: 'How do I contact support?',
    answer:
      `Existing clients use their project channel or the support email given at handover. New enquiries can reach us at ${company.email} during business hours (Mon – Fri, 9:00 – 18:00).`,
  },
  {
    id: 26,
    category: 'support',
    question: 'Will you train our team to use the new system?',
    answer:
      'Yes. We provide documentation, hands-on training sessions and handover walkthroughs, so your team feels confident operating and extending the solution.',
  },
]
