import { company } from '@/config/company'

export type HelpCenterCategory = 'start' | 'delivery' | 'billing' | 'support' | 'security' | 'tech'

export interface HelpCenterFaqItem {
  id: number
  category: HelpCenterCategory
  categoryLabel: string
  question: string
  answer: string
}

export const helpCenterCategories: { id: HelpCenterCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'start', label: 'Getting Started' },
  { id: 'delivery', label: 'Projects & Delivery' },
  { id: 'billing', label: 'Billing' },
  { id: 'support', label: 'Support' },
  { id: 'security', label: 'Security' },
  { id: 'tech', label: 'Technology' },
]

export const helpCenterFaqs: HelpCenterFaqItem[] = [
  {
    id: 1,
    category: 'start',
    categoryLabel: 'Getting Started',
    question: 'How do I request a quote for my project?',
    answer:
      `Click "Get a Quote" in the header or email ${company.email} with a short description of your goals, timeline and budget range. We review every request and reply within one business day, usually with a few clarifying questions or a call invitation.`,
  },
  {
    id: 2,
    category: 'start',
    categoryLabel: 'Getting Started',
    question: 'What information should I prepare before we talk?',
    answer:
      'It helps to share the problem you want to solve, who will use the product, any existing systems it must connect to, and your target launch date. Rough ideas are fine — discovery workshops are exactly for turning them into a clear scope.',
  },
  {
    id: 3,
    category: 'start',
    categoryLabel: 'Getting Started',
    question: 'Which of your services is right for me?',
    answer:
      'Custom software and mobile apps suit new digital products; AI & machine learning and data engineering suit teams with data to put to work; IoT and edge AI connect physical devices; cloud & DevOps modernise how you build and run software. Tell us your goal and we will recommend a path.',
  },
  {
    id: 4,
    category: 'delivery',
    categoryLabel: 'Projects & Delivery',
    question: 'How long does a typical project take?',
    answer:
      'It depends on scope. A focused proof of concept can take a few weeks, while a full platform is delivered in phases over several months. After discovery we give you a milestone-based timeline so you always know what ships when.',
  },
  {
    id: 5,
    category: 'delivery',
    categoryLabel: 'Projects & Delivery',
    question: 'How will I be kept updated on progress?',
    answer:
      'We work in short agile sprints with regular demos, so you see working software early and often. You will have a named project lead, a shared channel for day-to-day questions and clear sprint summaries.',
  },
  {
    id: 6,
    category: 'delivery',
    categoryLabel: 'Projects & Delivery',
    question: 'What do I receive at handover?',
    answer:
      'You receive the source code, deployment scripts, technical documentation and admin credentials, plus a walkthrough session with your team so you can run and extend the solution with confidence.',
  },
  {
    id: 7,
    category: 'billing',
    categoryLabel: 'Billing',
    question: 'What pricing models do you offer?',
    answer:
      'We typically work on a fixed price for well-defined scopes, time-and-materials for evolving products, or a dedicated team arrangement for long-term collaboration. We will recommend the model that best balances certainty and flexibility for your project.',
  },
  {
    id: 8,
    category: 'billing',
    categoryLabel: 'Billing',
    question: 'How are invoices issued and paid?',
    answer:
      'Invoices are issued against agreed milestones or monthly timesheets, as set out in your contract. Payment terms and accepted methods are confirmed in your agreement; for billing questions, email us with your invoice number.',
  },
  {
    id: 9,
    category: 'support',
    categoryLabel: 'Support',
    question: 'Do you offer support after launch?',
    answer:
      'Yes. We offer maintenance and support plans covering bug fixes, security patches, monitoring and enhancements. Ask us about the plans available for your solution when you request a quote.',
  },
  {
    id: 10,
    category: 'support',
    categoryLabel: 'Support',
    question: 'How do I report a problem with my solution?',
    answer:
      `Use the support form on this page or email ${company.email}. Include what happened, what you expected, the affected page or device and any screenshots or error messages — the more detail, the faster we can resolve it.`,
  },
  {
    id: 11,
    category: 'support',
    categoryLabel: 'Support',
    question: 'What is your response time for support requests?',
    answer:
      'We reply to all enquiries within one business day. Clients on a support plan receive priority handling with response targets defined in their service agreement.',
  },
  {
    id: 12,
    category: 'security',
    categoryLabel: 'Security',
    question: 'How do you keep my data and code secure?',
    answer:
      'Security is built into every layer: encryption in transit and at rest, role-based access control, secure code review and least-privilege access for our engineers. We follow secure-by-design practices from architecture through deployment.',
  },
  {
    id: 13,
    category: 'security',
    categoryLabel: 'Security',
    question: 'Will you sign an NDA, and who owns the IP?',
    answer:
      'Yes — we are happy to sign a mutual NDA before discussing your project. Intellectual property terms are set out in the contract, and in standard engagements the custom work created for you belongs to you.',
  },
  {
    id: 14,
    category: 'security',
    categoryLabel: 'Security',
    question: 'Where is my solution hosted?',
    answer:
      'We deploy to leading cloud platforms and can host in the region that suits your data-residency and compliance needs, or deploy into your own cloud account or on-premise environment.',
  },
  {
    id: 15,
    category: 'tech',
    categoryLabel: 'Technology',
    question: 'Which technologies do you work with?',
    answer:
      'We cover modern front-end and back-end frameworks, mobile, cloud, DevOps, databases and AI/ML tooling. See the Tech Stack menu in the header for the full list — and if your team already uses a stack, we adapt to it.',
  },
  {
    id: 16,
    category: 'tech',
    categoryLabel: 'Technology',
    question: 'Can you connect my existing devices and sensors?',
    answer:
      'In most cases yes. We integrate devices over common IoT protocols and gateways, stream the data to the cloud or the edge, and build dashboards, alerts and automation on top. Share your device models and we will confirm feasibility.',
  },
  {
    id: 17,
    category: 'tech',
    categoryLabel: 'Technology',
    question: 'Is my data ready for an AI project?',
    answer:
      'Not sure? That is common. We start with a short data assessment to check quality, volume and access, then recommend whether to build a model, use a pre-trained or LLM-based approach, or improve your data first.',
  },
]
