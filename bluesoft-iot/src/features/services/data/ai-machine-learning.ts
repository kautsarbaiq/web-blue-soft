import type { ServiceData } from '../types/service.types'

const rocketIcon = { viewBox: '0 0 24 24', icon: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline>' }
const eyeIcon = { viewBox: '0 0 24 24', icon: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>' }
const chatIcon = { viewBox: '0 0 24 24', icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>' }
const boltIcon = { viewBox: '0 0 24 24', icon: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>' }
const anomalyIcon = { viewBox: '0 0 24 24', icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>' }
const gridIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"></path>',
}
const targetRingIcon = { viewBox: '0 0 24 24', icon: '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>' }
const shieldLockIcon = { viewBox: '0 0 24 24', icon: '<rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>' }
const antennaIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0"></path><circle cx="12" cy="20" r="1"></circle>',
}

export const aiMachineLearning: ServiceData = {
  slug: 'ai-machine-learning',
  metaTitle: 'AI & Machine Learning Services — BLUESOFT IOT SDN BHD',
  metaDescription: 'AI and machine learning development: predictive analytics, computer vision and generative AI by BLUESOFT IOT SDN BHD.',
  heroTag: 'AI & Machine Learning',
  heroTitlePrefix: 'Turn Your Data into ',
  heroTitleEm: 'Intelligent Decisions',
  heroLede: 'Predictive models, computer vision and conversational AI — designed, trained and deployed into real products, with monitoring that keeps them accurate.',
  stats: [
    { to: 4, label: 'Core AI capability areas' },
    { to: 1, label: 'Deployed model, monitored' },
    { to: 4, suffix: '-stage', label: 'Delivery method' },
    { to: 100, suffix: '%', label: 'Your data stays yours' },
  ],
  overviewEyebrow: 'Overview',
  overviewTitle: 'AI that ships to production, not just to a slide deck',
  overviewParagraphs: [
    'Many AI initiatives stall at the prototype stage. We focus on the full path: finding a use case with measurable value, preparing data, training and validating models, then deploying them into your software with monitoring and retraining.',
    'From demand forecasting and anomaly detection to document intelligence and AI assistants, we build solutions that automate real work and support better decisions.',
  ],
  overviewChecks: ['Use-case discovery', 'Data preparation', 'Model training & validation', 'API / edge deployment', 'Monitoring & retraining', 'Responsible AI practices'],
  factsEyebrow: 'At a Glance',
  factsRows: [
    { label: 'Capabilities', value: 'Predictive, vision, NLP, GenAI' },
    { label: 'Deployment', value: 'Cloud API or edge device' },
    { label: 'Data', value: 'Private, secured pipelines' },
    { label: 'Lifecycle', value: 'MLOps with drift monitoring' },
  ],
  offerEyebrow: 'What We Offer',
  offerTitle: 'AI & Machine Learning Capabilities',
  offerLead: 'Specialist teams and proven delivery practices, covering everything from the first workshop to long-term evolution.',
  offerCards: [
    { icon: rocketIcon, title: 'Predictive Analytics', desc: 'Forecasting, demand planning, churn and risk models that turn history into foresight.' },
    { icon: eyeIcon, title: 'Computer Vision', desc: 'Defect detection, counting, OCR and safety monitoring from images and video streams.' },
    { icon: chatIcon, title: 'NLP & Chatbots', desc: 'Conversational assistants, document understanding and search over your own knowledge.' },
    { icon: boltIcon, title: 'Generative AI Solutions', desc: 'LLM-powered copilots and workflows with retrieval, guardrails and human review.' },
    { icon: anomalyIcon, title: 'Anomaly Detection', desc: 'Spot unusual patterns in sensor, transaction or log data before they become problems.' },
    { icon: gridIcon, title: 'MLOps & Deployment', desc: 'Versioned models, automated pipelines, monitoring and retraining in production.' },
  ],
  whyEyebrow: 'Why Bluesoft',
  whyTitle: 'Practical AI with Measurable Outcomes',
  whyLead: 'We begin with the business question, not the algorithm — and we measure success against outcomes your team cares about.',
  whyFeats: [
    { icon: targetRingIcon, title: 'Value-first', desc: 'Every initiative starts with a clear metric and a realistic data audit.' },
    { icon: shieldLockIcon, title: 'Privacy-aware', desc: 'Your data is handled securely and models are built with governance in mind.' },
    { icon: antennaIcon, title: 'Cloud to edge', desc: 'Deploy models in the cloud or directly on devices where latency matters.' },
  ],
  techStack: ['Python', 'PyTorch', 'TensorFlow', 'scikit-learn', 'OpenCV', 'Hugging Face', 'LangChain', 'Vector databases', 'MLflow', 'FastAPI', 'ONNX / TensorRT', 'Airflow', 'Jupyter', 'Docker'],
  processTitle: 'How We Deliver AI & Machine Learning',
  processSteps: [
    { title: 'Discover', desc: 'Identify high-value use cases and audit available data.' },
    { title: 'Prototype', desc: 'Rapid experiments to prove feasibility against agreed metrics.' },
    { title: 'Productionise', desc: 'Integrate the model into your software with secure APIs.' },
    { title: 'Monitor & Improve', desc: 'Track accuracy and drift, and retrain as conditions change.' },
  ],
  faqEyebrow: 'FAQ',
  faqTitle: 'Frequently Asked Questions',
  faqLead: 'Quick answers to what teams ask us most about AI & Machine Learning.',
  faqs: [
    {
      q: 'How much data do we need to start?',
      a: 'It varies by use case. Some problems can start with a few thousand records or pretrained models; others need more. A short data audit tells us what is feasible before you commit to a build.',
    },
    { q: 'Can you work with our confidential data?', a: 'Yes. We work under NDA, use secured environments and can deploy models fully within your own cloud or premises.' },
    { q: 'Do you build with large language models?', a: 'Yes. We build retrieval-based assistants, document workflows and copilots, with guardrails and evaluation so outputs stay reliable.' },
    { q: 'How do you keep models accurate over time?', a: 'We deploy monitoring for data drift and performance, and set up retraining pipelines so models adapt as your business changes.' },
  ],
  relatedSlugs: ['data-engineering', 'data-analytics', 'iot-platforms'],
}
