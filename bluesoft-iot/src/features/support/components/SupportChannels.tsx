import { company, emailHref, mobileHref } from '@/config/company'
function ArrowIcon() {
  return (
    <svg
      className="ic"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

export function SupportChannels() {
  return (
    <section className="chan">
      <div className="wrap">
        <div className="cards">
          <div className="card rv">
            <div className="ibox">
              <svg
                className="ic"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
                <polyline points="22 6 12 13 2 6" />
              </svg>
            </div>
            <h3>Email Support</h3>
            <p>Send details and attachments &mdash; best for non-urgent requests.</p>
            <a href={emailHref} className="more">
              {company.email} <ArrowIcon />
            </a>
          </div>

          <div className="card rv">
            <div className="ibox">
              <svg
                className="ic"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <h3>Phone Support</h3>
            <p>Speak with an engineer, Mon &ndash; Fri 9:00 &ndash; 18:00.</p>
            <a href={mobileHref} className="more">
              {company.mobileLabel} <ArrowIcon />
            </a>
          </div>

          <div className="card rv">
            <div className="ibox">
              <svg
                className="ic"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <h3>Raise a Ticket</h3>
            <p>Tracked, prioritised requests with a reference number.</p>
            <a href="#ticket" className="more">
              Open ticket form <ArrowIcon />
            </a>
          </div>

          <div className="card rv">
            <div className="ibox">
              <svg
                className="ic"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </div>
            <h3>Help Center</h3>
            <p>Guides, documentation and troubleshooting articles.</p>
            <a href="#faq" className="more">
              Browse articles <ArrowIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
