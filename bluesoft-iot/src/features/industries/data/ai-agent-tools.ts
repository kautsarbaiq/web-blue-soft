import type { IndustryData } from '../types/industry.types'

const messageSquareIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>',
}
const targetIcon = {
  viewBox: '0 0 24 24',
  icon: '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>',
}
const fileTextIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>',
}
const settingsSunIcon = {
  viewBox: '0 0 24 24',
  icon: '<circle cx="12" cy="12" r="3"></circle><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"></path>',
}
const searchIcon = { viewBox: '0 0 24 24', icon: '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>' }
const shieldCheckIcon = {
  viewBox: '0 0 24 24',
  icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline>',
}
const agentIcon = {
  viewBox: '0 0 24 24',
  icon: '<rect x="3" y="8" width="18" height="12" rx="3"></rect><path d="M12 8V4"></path><circle cx="12" cy="3" r="1"></circle><circle cx="8.5" cy="14" r="1.2"></circle><circle cx="15.5" cy="14" r="1.2"></circle>',
}
const shieldLockIcon = { viewBox: '0 0 24 24', icon: '<rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>' }
const activityIcon = { viewBox: '0 0 24 24', icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>' }

export const aiAgentTools: IndustryData = {
  slug: 'ai-agent-tools',
  metaTitle: 'AI Agent Tools Software Development | BLUESOFT IOT SDN BHD',
  metaDescription:
    'Custom AI agents, copilots and workflow automation that read your data, use your tools and complete multi-step tasks — with human oversight, guardrails and clear audit trails.',
  heroIcon: { viewBox: '0 0 24 24', icon: '<rect x="3" y="8" width="18" height="12" rx="2"></rect><path d="M12 8V4M8 14h.01M16 14h.01M9 18h6"></path><circle cx="12" cy="3" r="1"></circle>' },
  heroTag: 'AI Agent Tools',
  heroTitlePrefix: 'Autonomous AI Agents That ',
  heroTitleEm: 'Get Work Done',
  heroLede:
    'Custom AI agents, copilots and workflow automation that read your data, use your tools and complete multi-step tasks — with human oversight, guardrails and clear audit trails.',
  stats: [
    { to: 25, suffix: '+', label: 'Projects Delivered' },
    { to: 8, suffix: '+', label: 'Expert Engineers' },
    { to: 15, suffix: '+', label: 'Years of Experience' },
    { to: 9, suffix: '/10', label: 'Client Satisfaction' },
  ],
  overviewEyebrow: 'AI Agent Tools',
  overviewTitle: 'Move from Chatbots to Agents That Take Action',
  overviewParagraphs: [
    'Modern AI agents go beyond answering questions: they plan steps, call APIs, query databases, draft documents and hand off to people when needed. Done well, they remove repetitive work across support, sales, operations and finance.',
    'Bluesoft IoT designs agents with retrieval-augmented knowledge, tool-use, evaluation and monitoring, so they are accurate, secure and measurable — not just impressive demos.',
  ],
  overviewChecks: ['RAG over your own documents', 'Tool & API integration', 'Guardrails and human approval steps', 'Evaluation & monitoring'],
  modulesTitle: 'AI Agent Solutions We Build',
  modulesLead: 'Practical agents designed around real business workflows.',
  modules: [
    { icon: messageSquareIcon, title: 'Customer Support Agents', desc: 'Answer questions from your knowledge base, resolve tickets and escalate with context.' },
    { icon: targetIcon, title: 'Sales & Outreach Copilots', desc: 'Research leads, draft personalised emails and update the CRM automatically.' },
    { icon: fileTextIcon, title: 'Document & Data Agents', desc: 'Extract, classify and summarise invoices, contracts and reports.' },
    { icon: settingsSunIcon, title: 'Workflow Automation Agents', desc: 'Orchestrate multi-step processes across ERP, email and internal tools.' },
    { icon: searchIcon, title: 'Enterprise Knowledge Assistants', desc: 'Permission-aware answers across wikis, drives and tickets with citations.' },
    { icon: shieldCheckIcon, title: 'Agent Guardrails & Observability', desc: 'Policy checks, approval gates, logging, cost tracking and evaluation suites.' },
  ],
  whyTitle: 'Agentic AI Engineered for Reliability',
  whyLead: 'Impact comes from careful design, testing and governance — not from prompts alone.',
  whyFeats: [
    { icon: agentIcon, title: 'AI-first engineering', desc: 'LLMs, retrieval, tool-use and evaluation as a coherent system.' },
    { icon: shieldLockIcon, title: 'Secure by design', desc: 'Data isolation, access controls and prompt-injection defences.' },
    { icon: activityIcon, title: 'Measured outcomes', desc: 'Test sets and dashboards that prove accuracy and time saved.' },
  ],
  processTitle: 'From Idea to Launch — AI Agent Tools',
  processSteps: [
    { title: 'Discover', desc: 'Identify high-value workflows and define success metrics and risks.' },
    { title: 'Design', desc: 'Design agent behaviour, knowledge sources, tools and guardrails.' },
    { title: 'Develop', desc: 'Build, evaluate on real cases and tune with your experts.' },
    { title: 'Deliver & Support', desc: 'Deploy with monitoring, human oversight and continuous improvement.' },
  ],
  techStack: ['Python', 'LangChain', 'LlamaIndex', 'Claude API', 'OpenAI API', 'Vector DBs', 'FastAPI', 'Node.js', 'React', 'AWS', 'Docker'],
  useCasesTitle: 'Real-World AI Agent Tools Use Cases',
  useCases: [
    { icon: messageSquareIcon, tag: 'Support', title: 'Agent that resolves common tickets from your docs' },
    { icon: targetIcon, tag: 'Finance', title: 'Invoice extraction and reconciliation agent' },
    { icon: fileTextIcon, tag: 'Sales', title: 'Lead research and CRM update copilot' },
    { icon: settingsSunIcon, tag: 'Operations', title: 'Multi-step workflow agent with approvals' },
  ],
  faqs: [
    {
      q: 'How do you prevent AI agents from making mistakes?',
      a: 'We combine grounded retrieval, constrained tools, approval steps for sensitive actions and automated evaluation on real examples, then monitor performance in production.',
    },
    {
      q: 'Can agents work with our private data securely?',
      a: 'Yes. We design data isolation and permission-aware retrieval, and can deploy within your cloud or private environment.',
    },
    {
      q: 'Which AI models do you use?',
      a: 'We choose models per use case — including Claude and other leading models — and design the system so models can be swapped as the technology evolves.',
    },
  ],
  relatedSlugs: ['crm', 'search-engines', 'erp'],
}
