import type { ServiceData } from '../types/service.types'

const refreshIcon = {
  viewBox: '0 0 24 24',
  icon: '<polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>',
}
const dbIcon = {
  viewBox: '0 0 24 24',
  icon: '<ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>',
}
const boltIcon = { viewBox: '0 0 24 24', icon: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>' }
const checkIcon = { viewBox: '0 0 24 24', icon: '<polyline points="20 6 9 17 4 12"></polyline>' }
const layersIcon = {
  viewBox: '0 0 24 24',
  icon: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
}
const shieldLockIcon = { viewBox: '0 0 24 24', icon: '<rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>' }
const stackIcon = { viewBox: '0 0 24 24', icon: '<rect x="2" y="2" width="20" height="8" rx="2"></rect><rect x="2" y="14" width="20" height="8" rx="2"></rect><path d="M6 6h.01M6 18h.01"></path>' }

export const dataEngineering: ServiceData = {
  slug: 'data-engineering',
  metaTitle: 'Data Engineering Services — BLUESOFT IOT SDN BHD',
  metaDescription: 'Data engineering services: ETL/ELT pipelines, data warehouses, lakehouses and data quality by BLUESOFT IOT SDN BHD.',
  heroTag: 'Data Engineering',
  heroTitlePrefix: 'Reliable Pipelines for ',
  heroTitleEm: 'Data You Can Trust',
  heroLede:
    'Modern data platforms — ingestion, transformation, warehousing and governance — that deliver clean, timely data to analytics, applications and AI.',
  stats: [
    { to: 3, suffix: '-step', label: 'Ingest · Transform · Serve' },
    { to: 1, label: 'Governed warehouse' },
    { to: 24, suffix: '/7', label: 'Automated pipeline monitoring' },
    { to: 4, suffix: '-stage', label: 'Delivery method' },
  ],
  overviewEyebrow: 'Overview',
  overviewTitle: 'The foundation every analytics and AI project depends on',
  overviewParagraphs: [
    'Dashboards and models are only as good as the data behind them. We build the pipelines and platforms that collect data from every source, clean it, model it and deliver it reliably to the people and systems that need it.',
    'Batch or streaming, on cloud or on-premise, our data engineers apply software engineering discipline — testing, version control, monitoring — to data.',
  ],
  overviewChecks: ['ETL / ELT pipelines', 'Data warehouse & lakehouse', 'Streaming ingestion', 'Data quality checks', 'Governance & lineage', 'Cost-efficient storage'],
  factsEyebrow: 'At a Glance',
  factsRows: [
    { label: 'Patterns', value: 'Batch, micro-batch & streaming' },
    { label: 'Targets', value: 'Warehouse, lake or lakehouse' },
    { label: 'Quality', value: 'Automated tests & alerts' },
    { label: 'Orchestration', value: 'Airflow, dbt, cloud-native' },
  ],
  offerEyebrow: 'What We Offer',
  offerTitle: 'Data Engineering Capabilities',
  offerLead: 'Specialist teams and proven delivery practices, covering everything from the first workshop to long-term evolution.',
  offerCards: [
    { icon: refreshIcon, title: 'Data Pipeline Development', desc: 'Robust ETL / ELT pipelines that ingest from databases, APIs, files and IoT streams.' },
    { icon: dbIcon, title: 'Data Warehouse & Lakehouse', desc: 'Modern, scalable storage designed for fast analytics and sensible cost.' },
    { icon: boltIcon, title: 'Real-Time Streaming', desc: 'Kafka-based event pipelines for live dashboards, alerts and operational use cases.' },
    { icon: checkIcon, title: 'Data Quality & Observability', desc: 'Automated validation, freshness checks and alerting when something drifts.' },
    { icon: layersIcon, title: 'Data Modelling', desc: 'Clean, documented models that give analysts and applications consistent definitions.' },
    { icon: shieldLockIcon, title: 'Governance & Security', desc: 'Access control, lineage and compliance practices that protect sensitive data.' },
  ],
  whyEyebrow: 'Why Bluesoft',
  whyTitle: 'Data Engineering with Software Discipline',
  whyLead: 'We treat pipelines as production software: tested, versioned, monitored and documented — so they keep working when you are not looking.',
  whyFeats: [
    { icon: checkIcon, title: 'Tested pipelines', desc: 'Automated checks catch bad data before it reaches reports.' },
    { icon: stackIcon, title: 'Scalable by design', desc: 'Architectures that handle growing volumes without rewrites.' },
    { icon: shieldLockIcon, title: 'Governed access', desc: 'Clear ownership, lineage and permissions across every dataset.' },
  ],
  techStack: ['Apache Airflow', 'dbt', 'Apache Spark', 'Kafka', 'Snowflake', 'BigQuery', 'Redshift', 'Delta Lake', 'PostgreSQL', 'Python', 'SQL', 'Great Expectations', 'Debezium', 'Terraform'],
  processTitle: 'How We Deliver Data Engineering',
  processSteps: [
    { title: 'Discover', desc: 'Inventory sources, consumers and quality problems.' },
    { title: 'Design', desc: 'Target architecture, data models and governance approach.' },
    { title: 'Build', desc: 'Implement pipelines with automated tests and monitoring.' },
    { title: 'Operate', desc: 'Run, optimise and evolve the platform as needs grow.' },
  ],
  faqEyebrow: 'FAQ',
  faqTitle: 'Frequently Asked Questions',
  faqLead: 'Quick answers to what teams ask us most about Data Engineering.',
  faqs: [
    {
      q: 'What is the difference between ETL and ELT?',
      a: 'ETL transforms data before loading; ELT loads raw data first and transforms inside the warehouse. ELT is common with modern cloud warehouses. We choose per use case.',
    },
    { q: 'Can you handle real-time data?', a: 'Yes. We build streaming pipelines with Kafka and similar tools for use cases that need data in seconds rather than hours.' },
    { q: 'Can you fix our existing messy pipelines?', a: 'Yes. We audit current jobs, add monitoring and tests, and refactor or replace the fragile parts step by step.' },
    { q: 'Do you work with our cloud of choice?', a: 'Yes — AWS, Azure and Google Cloud, as well as on-premise databases and hybrid setups.' },
  ],
  relatedSlugs: ['data-analytics', 'ai-machine-learning', 'iot-platforms'],
}
