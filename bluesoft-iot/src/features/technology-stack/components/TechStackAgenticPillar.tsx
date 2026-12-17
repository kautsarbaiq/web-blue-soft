const CHIPS = ['Ollama', 'RAG', 'Embeddings', 'Document Chunking', 'Semantic Kernel', 'Azure AI Foundry', 'Microsoft Agent Framework', 'MCP']

const FEATURES = [
  {
    title: 'Internal RAG Chatbot on Ollama',
    body: 'An internal chatbot running on Ollama for offline Q&A across company documents, customer support and HR knowledge bases — no data leaves your environment.',
    full: true,
    icon: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  },
  {
    title: 'Document Chunking',
    body: 'Source documents are split into meaningful chunks so answers stay grounded in the right passage.',
    icon: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="8" y1="13" x2="16" y2="13" /><line x1="8" y1="17" x2="16" y2="17" /></>,
  },
  {
    title: 'Embeddings & Retrieval',
    body: 'Chunks are embedded and retrieved by relevance to feed accurate context to the language model.',
    icon: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" /><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
  },
  {
    title: 'Microsoft Agent Framework & Semantic Kernel',
    body: 'Hands-on exploration of multi-agent workflows across the Microsoft AI stack, including Azure AI Foundry.',
    icon: <><circle cx="5" cy="6" r="2.5" /><circle cx="19" cy="6" r="2.5" /><circle cx="12" cy="19" r="2.5" /><path d="M5 8.5c0 5 7 3 7 8M19 8.5c0 5-7 3-7 8" /></>,
  },
  {
    title: 'MCP Tool-Calling',
    body: 'Model Context Protocol tool-calling lets agents reach business systems and take actions, not just answer questions.',
    icon: <><path d="M9 2v6M15 2v6" /><path d="M6 8h12v4a6 6 0 0 1-12 0z" /><path d="M12 18v4" /></>,
  },
]

export function TechStackAgenticPillar() {
  return (
    <section className="sec" id="agentic-ai">
      <div className="wrap pillar">
        <div className="pl-info rv">
          <div className="ibig">
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="8" width="18" height="12" rx="3" />
              <path d="M12 8V4" />
              <circle cx="12" cy="3" r="1" />
              <circle cx="8.5" cy="14" r="1.2" />
              <circle cx="15.5" cy="14" r="1.2" />
            </svg>
          </div>
          <span className="eyebrow">01 &middot; Agentic AI &amp; LLM Systems</span>
          <h2 className="title">Private, Offline AI That Knows Your Business</h2>
          <p className="lead">
            We build retrieval-augmented assistants that run on your own infrastructure, and we are hands-on with the
            Microsoft AI stack for multi-agent workflows.
          </p>
          <div className="chips">
            {CHIPS.map((chip) => (
              <span key={chip}>{chip}</span>
            ))}
          </div>
        </div>
        <div className="fgl">
          {FEATURES.map((feature) => (
            <article className={`fc2 rv${feature.full ? ' full' : ''}`} key={feature.title}>
              <div className="ibox">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {feature.icon}
                </svg>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
