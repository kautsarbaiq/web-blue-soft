import { siteIcons } from '@/assets/icons/siteIcons'
import type { CaseStudy } from '../types/caseStudy.types'

export const caseStudies: CaseStudy[] = [
  {
    id: 'smart-estate-monitoring',
    no: '01',
    industry: 'Agriculture · IoT',
    categories: ['iot', 'data'],
    scene: siteIcons['csStudy.scene1'],
    sceneLabel: 'Field sensors connected to a gateway and dashboard',
    location: 'Malaysia',
    duration: '9-month engagement',
    client: 'Plantation group',
    title: 'Smart Estate Monitoring for a Plantation Group',
    challenge:
      'Irrigation and fertiliser decisions were made by manual field walks across thousands of hectares, leading to wasted water, uneven yields and slow reaction to dry spells.',
    solution:
      'We deployed solar-powered soil and weather sensors on a long-range LoRaWAN network, streamed readings to a cloud dashboard and added alert rules and irrigation scheduling for estate managers on mobile.',
    results: [
      { value: '31%', label: 'less water used' },
      { value: '18%', label: 'higher yield per block' },
      { value: '24/7', label: 'live field visibility' },
    ],
    quote: 'We now see every block in real time instead of waiting for the weekly report.',
    quoteAuthor: 'Estate Operations Director',
    tags: ['LoRaWAN', 'MQTT', 'Node.js', 'PostgreSQL', 'React Native'],
  },
  {
    id: 'offline-clinical-ai-assistant',
    no: '02',
    industry: 'Healthcare · AI',
    categories: ['ai'],
    scene: siteIcons['csStudy.scene2'],
    sceneLabel: 'Private on-premise AI assistant answering questions',
    location: 'Malaysia',
    duration: '5-month engagement',
    client: 'Private hospital group',
    title: 'Private, Offline AI Assistant for Clinical Knowledge',
    challenge:
      'Clinicians lost time searching hundreds of SOPs, formularies and policy documents, and patient-data rules ruled out sending anything to public cloud AI services.',
    solution:
      "We built a retrieval-augmented assistant that runs entirely on the hospital's own servers using offline open-source LLMs, with role-based access, source citations on every answer and full audit logs.",
    results: [
      { value: '70%', label: 'faster document lookup' },
      { value: '0', label: 'records sent outside' },
      { value: '2,400', label: 'documents indexed' },
    ],
    quote: 'It answers in seconds and shows exactly which policy it used — and nothing leaves our network.',
    quoteAuthor: 'Head of IT, Healthcare Provider',
    tags: ['Ollama', 'RAG', 'Python', 'Vector DB', 'On-prem GPU'],
  },
  {
    id: 'unified-learning-platform',
    no: '03',
    industry: 'Education · EdTech',
    categories: ['edtech', 'data'],
    scene: siteIcons['csStudy.scene3'],
    sceneLabel: 'Learning platform with course progress and analytics',
    location: 'Malaysia & SEA',
    duration: '8-month engagement',
    client: 'College group',
    title: 'Unified Learning Platform for a Multi-Campus College Group',
    challenge:
      'Five campuses ran separate timetables, grade sheets and learning tools. Staff re-keyed data weekly and lecturers had no early signal of students at risk of falling behind.',
    solution:
      'We delivered one cloud LMS with live classes, assessments, attendance and parent portals, plus an analytics layer that flags at-risk learners early and automates reporting for administrators.',
    results: [
      { value: '42k', label: 'active learners' },
      { value: '+21%', label: 'assessment pass rate' },
      { value: '65%', label: 'less admin paperwork' },
    ],
    quote: 'One login, one source of truth. Our lecturers finally spend time teaching, not copying spreadsheets.',
    quoteAuthor: 'Academic Registrar',
    tags: ['React', 'Laravel', 'MySQL', 'WebRTC', 'AWS'],
  },
  {
    id: 'demand-forecasting-retail',
    no: '04',
    industry: 'Retail · Analytics',
    categories: ['data', 'ai'],
    scene: siteIcons['csStudy.scene4'],
    sceneLabel: 'Demand forecast chart with stock alerts',
    location: 'Malaysia',
    duration: '6-month engagement',
    client: 'Retail chain · 62 stores',
    title: 'Demand Forecasting & Inventory Analytics for a Retail Chain',
    challenge:
      'Replenishment relied on gut feel and monthly spreadsheets. Popular items ran out during promotions while slow movers tied up cash in warehouses.',
    solution:
      'We unified POS, warehouse and promotion data into a cloud data platform, trained store-level forecasting models and delivered live dashboards with automatic reorder suggestions for category managers.',
    results: [
      { value: '−38%', label: 'stockout incidents' },
      { value: '−26%', label: 'excess inventory' },
      { value: '4 hrs', label: 'to daily insight, from 4 days' },
    ],
    quote: 'We plan promotions with confidence now — the forecast is in our hands every morning.',
    quoteAuthor: 'Head of Merchandising',
    tags: ['Python', 'dbt', 'BigQuery', 'Power BI', 'Airflow'],
  },
  {
    id: 'secure-cloud-migration-fintech',
    no: '05',
    industry: 'FinTech · Cloud',
    categories: ['cloud'],
    scene: siteIcons['csStudy.scene5'],
    sceneLabel: 'Secure cloud deployment pipeline',
    location: 'Southeast Asia',
    duration: '7-month engagement',
    client: 'Payments company',
    title: 'Secure Cloud Migration & DevOps for a Payments Platform',
    challenge:
      'A fast-growing payments company was running on ageing servers with monthly manual releases, painful peak-day outages and rising audit and compliance demands.',
    solution:
      'We re-platformed services onto containers in a multi-zone cloud, introduced infrastructure-as-code, automated CI/CD with security scanning, and set up 24/7 monitoring with on-call runbooks.',
    results: [
      { value: '99.99%', label: 'uptime achieved' },
      { value: '30×', label: 'more frequent releases' },
      { value: '−42%', label: 'infrastructure cost' },
    ],
    quote: 'Peak-day traffic used to worry us. Now releases are routine and the platform simply scales.',
    quoteAuthor: 'VP Engineering',
    tags: ['AWS', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Prometheus'],
  },
  {
    id: 'cold-chain-tracking-logistics',
    no: '06',
    industry: 'Logistics · IoT + Mobile',
    categories: ['iot', 'mobile'],
    scene: siteIcons['csStudy.scene6'],
    sceneLabel: 'Cold-chain truck with temperature tracking and mobile app',
    location: 'Malaysia & Singapore',
    duration: '6-month engagement',
    client: 'Food distributor',
    title: 'Cold-Chain Tracking & Driver App for a Food Distributor',
    challenge:
      'Temperature excursions in refrigerated trucks were only discovered after delivery, causing spoiled stock, disputed claims and no proof of compliance for retail customers.',
    solution:
      'We fitted trucks with temperature and GPS sensors, built a real-time control tower for dispatchers, and shipped a driver mobile app with instant alerts, digital proof-of-delivery and automatic compliance reports.',
    results: [
      { value: '−47%', label: 'stock spoilage' },
      { value: '<60s', label: 'alert response time' },
      { value: '100%', label: 'digital delivery proof' },
    ],
    quote: 'We catch a problem while the truck is still on the road — not after the customer complains.',
    quoteAuthor: 'Logistics Manager',
    tags: ['IoT Sensors', 'MQTT', 'Flutter', 'Go', 'TimescaleDB'],
  },
]

export interface CaseStudyFilter {
  key: 'all' | CaseStudy['categories'][number]
  label: string
}

export const caseStudyFilters: CaseStudyFilter[] = [
  { key: 'all', label: 'All Stories' },
  { key: 'iot', label: 'IoT' },
  { key: 'ai', label: 'AI & ML' },
  { key: 'data', label: 'Data & Analytics' },
  { key: 'cloud', label: 'Cloud & DevOps' },
  { key: 'edtech', label: 'EdTech' },
  { key: 'mobile', label: 'Mobile' },
]
