import { useState, type FormEvent } from 'react'
import { company } from '@/config/company'
import { useEnquiry } from '@/hooks/useEnquiry'

const initialForm = {
  name: '',
  email: '',
  company: '',
  plan: 'Standard',
  issueType: 'Bug / error',
  severity: 'Medium – partial impact',
  description: '',
}

type FormState = typeof initialForm

export function SupportTicketForm() {
  const [form, setForm] = useState<FormState>(initialForm)
  const [incomplete, setIncomplete] = useState(false)
  const { submit, isSending, hasFailed, outcome } = useEnquiry()

  function update<K extends keyof FormState>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const name = form.name.trim()
    const email = form.email.trim()
    const description = form.description.trim()

    const isValid = name !== '' && /^\S+@\S+\.\S+$/.test(email) && description !== ''
    setIncomplete(!isValid)
    if (!isValid) return

    submit({
      subject: `Support request: ${form.issueType} (${form.severity})`,
      replyTo: email,
      fields: [
        ['Name', name],
        ['Email', email],
        ['Company', form.company],
        ['Plan', form.plan],
        ['Issue type', form.issueType],
        ['Severity', form.severity],
      ],
      message: description,
    })
  }

  let notice: { text: string; isError?: boolean } | null = null
  if (incomplete) notice = { text: 'Please add your name, a valid email and a description.', isError: true }
  else if (hasFailed) notice = { text: `Your request was not sent. Please try again, or write to ${company.email}.`, isError: true }
  else if (outcome === 'sent') notice = { text: 'Thank you, we have your request. We will reply by email.' }
  else if (outcome === 'mail-app')
    notice = { text: 'Your email app should now be open with the request filled in. Press send and we will reply by email.' }

  return (
    <section className="sec alt" id="ticket">
      <div className="wrap tkt">
        <div className="rv">
          <span className="eyebrow">Submit a Ticket</span>
          <h2 className="title">Tell us what&rsquo;s happening</h2>
          <p className="lead">
            Give us as much detail as you can. A support engineer will review your request and reply within the
            response time for your plan.
          </p>
          <div className="sla">
            <div className="f">
              <span className="ibox">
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
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </span>
              <div>
                <b>Mon &ndash; Fri &middot; 9:00 &ndash; 18:00</b>
                <span>Standard support hours (Malaysia time)</span>
              </div>
            </div>
            <div className="f">
              <span className="ibox">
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
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              </span>
              <div>
                <b>Critical issues first</b>
                <span>Severity 1 incidents are escalated immediately</span>
              </div>
            </div>
            <div className="f">
              <span className="ibox">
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
              </span>
              <div>
                <b>One thread, full history</b>
                <span>Every update stays on your ticket reference</span>
              </div>
            </div>
          </div>
        </div>

        <form className="form rv" onSubmit={handleSubmit} noValidate>
          <div className="row">
            <div className="fld">
              <label htmlFor="n">Full name</label>
              <input
                id="n"
                required
                placeholder="Your name"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
              />
            </div>
            <div className="fld">
              <label htmlFor="e">Work email</label>
              <input
                id="e"
                type="email"
                required
                placeholder="you@company.com"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
              />
            </div>
          </div>
          <div className="row">
            <div className="fld">
              <label htmlFor="c">Company</label>
              <input
                id="c"
                placeholder="Company name"
                value={form.company}
                onChange={(e) => update('company', e.target.value)}
              />
            </div>
            <div className="fld">
              <label htmlFor="p">Support plan</label>
              <select id="p" value={form.plan} onChange={(e) => update('plan', e.target.value)}>
                <option>Standard</option>
                <option>Business</option>
                <option>Enterprise</option>
                <option>Not sure</option>
              </select>
            </div>
          </div>
          <div className="row">
            <div className="fld">
              <label htmlFor="t">Issue type</label>
              <select id="t" value={form.issueType} onChange={(e) => update('issueType', e.target.value)}>
                <option>Bug / error</option>
                <option>IoT device or gateway</option>
                <option>Cloud / hosting</option>
                <option>Access & accounts</option>
                <option>Feature request</option>
                <option>Other</option>
              </select>
            </div>
            <div className="fld">
              <label htmlFor="s">Severity</label>
              <select id="s" value={form.severity} onChange={(e) => update('severity', e.target.value)}>
                <option>Low – question</option>
                <option>Medium – partial impact</option>
                <option>High – major feature down</option>
                <option>Critical – system down</option>
              </select>
            </div>
          </div>
          <div className="fld">
            <label htmlFor="d">Describe the issue</label>
            <textarea
              id="d"
              required
              placeholder="What happened, what you expected, and any error messages…"
              value={form.description}
              onChange={(e) => update('description', e.target.value)}
            />
          </div>
          <button className="btn btn-a" type="submit" disabled={isSending}>
            {isSending ? 'Sending…' : 'Submit Ticket'}{' '}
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
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
          {notice && (
            <div className={`ok on${notice.isError ? ' error' : ''}`} role="status">
              {notice.text}
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
