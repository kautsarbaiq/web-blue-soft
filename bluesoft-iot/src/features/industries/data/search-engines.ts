import type { IndustryData } from '../types/industry.types'

const searchIcon = { viewBox: '0 0 24 24', icon: '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>' }
const crawlIcon = {
  viewBox: '0 0 24 24',
  icon: '<ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>',
}
const aiChipIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="3" y="8" width="18" height="12" rx="3"></rect><path d="M12 8V4"></path><circle cx="12" cy="3" r="1"></circle><circle cx="8.5" cy="14" r="1.2"></circle><circle cx="15.5" cy="14" r="1.2"></circle>',
}
const docIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>',
}
const analyticsIcon = {
  viewBox: '0 0 24 24',
  icon: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>',
}
const globeIcon = {
  viewBox: '0 0 24 24',
  icon: '<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',
}
const boltIcon = { viewBox: '0 0 24 24', icon: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>' }
const shieldLockIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>',
}

export const searchEngines: IndustryData = {
  slug: 'search-engines',
  metaTitle: 'Search Engines Software Development | BLUESOFT IOT SDN BHD',
  metaDescription:
    'Custom search engines and discovery experiences — site search, product search, enterprise document search and vertical search — with ranking tuned to your data and users.',
  heroIcon: searchIcon,
  heroTag: 'Search Engine Development',
  heroTitlePrefix: 'Fast, Relevant Search for ',
  heroTitleEm: 'Sites, Apps & Enterprises',
  heroLede:
    'Custom search engines and discovery experiences — site search, product search, enterprise document search and vertical search — with ranking tuned to your data and users.',
  stats: [
    { to: 25, suffix: '+', label: 'Projects Delivered' },
    { to: 8, suffix: '+', label: 'Expert Engineers' },
    { to: 15, suffix: '+', label: 'Years of Experience' },
    { to: 9, suffix: '/10', label: 'Client Satisfaction' },
  ],
  overviewEyebrow: 'Search Engine Development',
  overviewTitle: 'Help People Find Exactly What They Need',
  overviewParagraphs: [
    'Search is often the highest-intent interaction on a website or in an app. Poor results frustrate users and cost revenue; excellent results build loyalty.',
    'Bluesoft IoT designs crawling, indexing and ranking pipelines — combining keyword and semantic (vector) search — and exposes them through clean APIs and polished search interfaces.',
  ],
  overviewChecks: ['Keyword + semantic search', 'Autocomplete & typo tolerance', 'Faceted filters & analytics', 'Crawlers and data connectors'],
  modulesTitle: 'Search Solutions We Deliver',
  modulesLead: 'From a simple site search box to an enterprise-wide knowledge finder.',
  modules: [
    { icon: searchIcon, title: 'Site & Product Search', desc: 'Instant results, facets, synonyms and merchandising controls.' },
    { icon: crawlIcon, title: 'Crawling & Indexing Pipelines', desc: 'Scalable crawlers and connectors for websites, databases and files.' },
    { icon: aiChipIcon, title: 'Semantic & AI Search', desc: 'Embeddings and natural-language queries for deeper understanding.' },
    { icon: docIcon, title: 'Enterprise Document Search', desc: 'Search across drives, wikis, tickets and email with permission-aware results.' },
    { icon: analyticsIcon, title: 'Search Analytics', desc: 'Top queries, zero-result reports and relevance tuning insights.' },
    { icon: globeIcon, title: 'Vertical & Multilingual Search', desc: 'Domain-specific ranking and support for multiple languages and scripts.' },
  ],
  whyTitle: 'Search Engineering With Measurable Relevance',
  whyLead: 'We test and tune ranking with real queries so improvements are visible in your metrics.',
  whyFeats: [
    { icon: boltIcon, title: 'Low-latency by design', desc: 'Distributed indexing and caching for consistently quick responses.' },
    { icon: aiChipIcon, title: 'Hybrid retrieval', desc: 'Blend keyword and vector search for best-of-both relevance.' },
    { icon: shieldLockIcon, title: 'Permission-aware', desc: 'Results respect user access rights on sensitive content.' },
  ],
  processTitle: 'From Idea to Launch — Search Engines',
  processSteps: [
    { title: 'Discover', desc: 'Review content sources, user queries and success metrics.' },
    { title: 'Design', desc: 'Design index schema, ranking strategy and interface.' },
    { title: 'Develop', desc: 'Build pipelines, ranking and UI, then evaluate on real queries.' },
    { title: 'Deliver & Support', desc: 'Deploy, monitor and continuously tune relevance.' },
  ],
  techStack: ['Elasticsearch', 'OpenSearch', 'Solr', 'Python', 'Node.js', 'Vector DBs', 'Kafka', 'React', 'Docker', 'Kubernetes', 'AWS'],
  useCasesTitle: 'Real-World Search Engines Use Cases',
  useCases: [
    { icon: searchIcon, tag: 'E-commerce', title: 'Product search with facets and personalisation' },
    { icon: crawlIcon, tag: 'Knowledge Base', title: 'Semantic search over documentation' },
    { icon: aiChipIcon, tag: 'Enterprise', title: 'Unified search across internal systems' },
    { icon: docIcon, tag: 'Media', title: 'Archive search with tagging and filters' },
  ],
  faqs: [
    {
      q: 'Can you build search on top of Elasticsearch or OpenSearch?',
      a: 'Yes — they are our common foundations, along with vector databases for semantic search.',
    },
    { q: 'Do you support non-English languages?', a: 'We configure analysers and ranking for multiple languages and scripts.' },
    {
      q: 'How do you measure search quality?',
      a: 'We build test query sets and track click-through, zero-result rates and relevance metrics to guide tuning.',
    },
  ],
  relatedSlugs: ['ai-agent-tools', 'ecommerce', 'job-portals'],
}
