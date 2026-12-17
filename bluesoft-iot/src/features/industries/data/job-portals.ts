import type { IndustryData } from '../types/industry.types'

const crmPeopleIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>',
}
const briefcaseIcon = { viewBox: '0 0 24 24', icon: '<rect x="2" y="7" width="20" height="14" rx="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>' }
const searchIcon = { viewBox: '0 0 24 24', icon: '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>' }
const fileTextIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>',
}
const creditCardIcon = { viewBox: '0 0 24 24', icon: '<rect x="1" y="4" width="22" height="16" rx="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line>' }
const bellIcon = { viewBox: '0 0 24 24', icon: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path>' }
const robotIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="3" y="8" width="18" height="12" rx="3"></rect><path d="M12 8V4"></path><circle cx="12" cy="3" r="1"></circle><circle cx="8.5" cy="14" r="1.2"></circle><circle cx="15.5" cy="14" r="1.2"></circle>',
}
const reportsIcon = {
  viewBox: '0 0 24 24',
  icon: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>',
}

export const jobPortals: IndustryData = {
  slug: 'job-portals',
  metaTitle: 'Job Portals Software Development | BLUESOFT IOT SDN BHD',
  metaDescription: 'We build job boards, recruitment platforms and applicant-tracking systems with intelligent matching, resume parsing and employer branding tools.',
  heroIcon: briefcaseIcon,
  heroTag: 'Job Portal Development',
  heroTitlePrefix: 'Smart Job Portals That ',
  heroTitleEm: 'Match Talent & Employers',
  heroLede: 'We build job boards, recruitment platforms and applicant-tracking systems with intelligent matching, resume parsing and employer branding tools.',
  stats: [
    { to: 25, suffix: '+', label: 'Projects Delivered' },
    { to: 8, suffix: '+', label: 'Expert Engineers' },
    { to: 15, suffix: '+', label: 'Years of Experience' },
    { to: 9, suffix: '/10', label: 'Client Satisfaction' },
  ],
  overviewEyebrow: 'Job Portal Development',
  overviewTitle: 'Connect the Right People with the Right Opportunities',
  overviewParagraphs: [
    'A successful job portal depends on search quality, trust and a smooth experience for both candidates and recruiters. Bluesoft IoT builds portals that feel fast, relevant and easy to manage.',
    'We combine classic search with AI matching and resume parsing, and add employer dashboards, paid listing plans and analytics to help you monetise.',
  ],
  overviewChecks: ['Candidate and employer dashboards', 'AI matching & resume parsing', 'Paid plans & featured listings', 'Email / SMS job alerts'],
  modulesTitle: 'Job Portal Features',
  modulesLead: 'Everything to launch a niche job board or a full recruitment platform.',
  modules: [
    { icon: crmPeopleIcon, title: 'Candidate Profiles & Resumes', desc: 'Rich profiles, resume builder, uploads and privacy controls.' },
    { icon: briefcaseIcon, title: 'Employer Job Posting', desc: 'Job creation, screening questions, branded company pages and team access.' },
    { icon: searchIcon, title: 'Search & AI Matching', desc: 'Filters, relevance ranking and recommendations for both sides.' },
    { icon: fileTextIcon, title: 'Applicant Tracking (ATS)', desc: 'Pipelines, interview scheduling, notes, scorecards and offers.' },
    { icon: creditCardIcon, title: 'Plans, Payments & Credits', desc: 'Subscription tiers, pay-per-post, featured jobs and invoicing.' },
    { icon: bellIcon, title: 'Alerts & Notifications', desc: 'Saved searches, application updates and recruiter outreach.' },
  ],
  whyTitle: 'Search and Matching That Feels Intelligent',
  whyLead: 'Relevance and speed decide whether job seekers return. We invest heavily in both.',
  whyFeats: [
    { icon: searchIcon, title: 'Search relevance', desc: 'Full-text search with faceted filters tuned to your market.' },
    { icon: robotIcon, title: 'AI-assisted matching', desc: 'Resume parsing, skill extraction and ranking models.' },
    { icon: reportsIcon, title: 'Monetisation tools', desc: 'Flexible pricing, upsells and analytics for growth.' },
  ],
  processTitle: 'From Idea to Launch — Job Portals',
  processSteps: [
    { title: 'Discover', desc: 'Define audience, revenue model, competitors and key features.' },
    { title: 'Design', desc: 'Design user journeys, data model and search approach.' },
    { title: 'Develop', desc: 'Build portal, admin console and integrations iteratively.' },
    { title: 'Deliver & Support', desc: 'Launch, seed content, measure and keep improving relevance.' },
  ],
  techStack: ['React', 'Next.js', 'Node.js', 'Python', 'Elasticsearch', 'PostgreSQL', 'Redis', 'Stripe', 'AWS', 'Docker'],
  useCasesTitle: 'Real-World Job Portals Use Cases',
  useCases: [
    { icon: crmPeopleIcon, tag: 'Niche Boards', title: 'Industry-specific job board with paid listings' },
    { icon: briefcaseIcon, tag: 'Recruiters', title: 'ATS with pipeline and interview scheduling' },
    { icon: searchIcon, tag: 'Campus', title: 'University placement portal' },
    { icon: fileTextIcon, tag: 'Enterprise', title: 'Internal mobility and referral platform' },
  ],
  faqs: [
    { q: 'Can the portal import jobs from other sources?', a: 'Yes. We can build feeds, APIs and importers where sources allow.' },
    { q: 'Do you support resume parsing?', a: 'We integrate or build parsing pipelines to extract skills, experience and education from uploaded resumes.' },
    { q: 'Can we charge employers?', a: 'Absolutely — subscriptions, pay-per-post, featured listings and credit bundles can all be built in.' },
  ],
  relatedSlugs: ['search-engines', 'crm', 'ai-agent-tools'],
}
