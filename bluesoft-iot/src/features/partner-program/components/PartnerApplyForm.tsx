import { company, emailHref } from '@/config/company'
import { useEnquiry } from '@/hooks/useEnquiry'
import { useRef, useState, type FormEvent } from 'react'

interface PartnerApplyFormProps {
  selectedTier: string
  onTierChange: (tier: string) => void
}

const POINTS = [
  {
    title: 'Quick response',
    body: 'A personal reply from our partnerships team in two business days.',
    icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>,
  },
  {
    title: 'No obligation',
    body: 'Explore the program and the right tier before you commit to anything.',
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  },
  {
    title: 'Partners worldwide',
    body: 'We work with partners across Malaysia, Southeast Asia and beyond.',
    icon: <><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>,
  },
]

type FieldName = 'name' | 'email' | 'company' | 'type' | 'message' | 'agree'

export function PartnerApplyForm({ selectedTier, onTierChange }: PartnerApplyFormProps) {
  const { submit, isSending, hasFailed, outcome } = useEnquiry()
  const [invalid, setInvalid] = useState<Set<FieldName>>(new Set())

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const companyRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const typeRef = useRef<HTMLSelectElement>(null)
  const websiteRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const agreeRef = useRef<HTMLInputElement>(null)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const checks: Array<[FieldName, HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null]> = [
      ['name', nameRef.current],
      ['email', emailRef.current],
      ['company', companyRef.current],
      ['type', typeRef.current],
      ['message', messageRef.current],
      ['agree', agreeRef.current],
    ]

    const nextInvalid = new Set<FieldName>()
    let firstInvalidEl: HTMLElement | null = null
    for (const [name, el] of checks) {
      if (el && !el.checkValidity()) {
        nextInvalid.add(name)
        if (!firstInvalidEl) firstInvalidEl = el
      }
    }

    setInvalid(nextInvalid)
    if (nextInvalid.size > 0) {
      firstInvalidEl?.focus()
      return
    }

    const name = nameRef.current?.value.trim() ?? ''
    const email = emailRef.current?.value.trim() ?? ''
    const company = companyRef.current?.value.trim() ?? ''
    const phone = phoneRef.current?.value.trim() ?? ''
    const type = typeRef.current?.value ?? ''
    const website = websiteRef.current?.value.trim() ?? ''
    const message = messageRef.current?.value.trim() ?? ''

    submit({
      subject: `Partner Program application - ${company}`,
      replyTo: email,
      fields: [
        ['Name', name],
        ['Email', email],
        ['Company', company],
        ['Phone', phone],
        ['Website', website],
        ['Tier', type],
      ],
      message,
    })
  }

  return (
    <section className="sec alt" id="apply">
      <div className="wrap apply">
        <div className="rv">
          <span className="eyebrow">Apply Today</span>
          <h2 className="title">Let&rsquo;s Build Something Great Together</h2>
          <p className="lead">
            Complete the short form and our partnerships team will get back to you within two business days to
            discuss the best fit.
          </p>
          <div className="pts">
            {POINTS.map((p) => (
              <div className="pt" key={p.title}>
                <span className="ibox">
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {p.icon}
                  </svg>
                </span>
                <div>
                  <b>{p.title}</b>
                  <span>{p.body}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="fcard rv">
          {outcome ? (
            <div className="ok" role="status" aria-live="polite">
              <div className="ibox">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3>Thank you for applying!</h3>
              {outcome === 'sent' ? (
                <p>We have your application and will reply by email within two business days.</p>
              ) : (
              <p>
                Your email app should open with your application pre-filled &mdash; just press send. If it
                doesn&rsquo;t, write to us at{' '}
                <a className="m" href={emailHref}>
                  {company.email}
                </a>{' '}
                and we will reply within two business days.
              </p>
              )}
            </div>
          ) : (
            <div>
              <h3>Partner Application</h3>
              <p>Fields marked with * are required.</p>
              <form className="frm" noValidate onSubmit={handleSubmit}>
                <div className={invalid.has('name') ? 'fld bad' : 'fld'}>
                  <label htmlFor="pp-name">Full name *</label>
                  <input id="pp-name" ref={nameRef} required placeholder="Jane Tan" autoComplete="name" />
                </div>
                <div className={invalid.has('email') ? 'fld bad' : 'fld'}>
                  <label htmlFor="pp-email">Work email *</label>
                  <input id="pp-email" ref={emailRef} type="email" required placeholder="jane@company.com" autoComplete="email" />
                </div>
                <div className={invalid.has('company') ? 'fld bad' : 'fld'}>
                  <label htmlFor="pp-company">Company *</label>
                  <input id="pp-company" ref={companyRef} required placeholder="Company name" autoComplete="organization" />
                </div>
                <div className="fld">
                  <label htmlFor="pp-phone">Phone</label>
                  <input id="pp-phone" ref={phoneRef} type="tel" placeholder="+60 12-345 6789" autoComplete="tel" />
                </div>
                <div className={invalid.has('type') ? 'fld bad' : 'fld'}>
                  <label htmlFor="pp-type">Partner tier *</label>
                  <select
                    id="pp-type"
                    ref={typeRef}
                    required
                    value={selectedTier}
                    onChange={(e) => onTierChange(e.target.value)}
                  >
                    <option value="">Select a tier</option>
                    <option value="Referral Partner">Referral Partner</option>
                    <option value="Reseller Partner">Reseller Partner</option>
                    <option value="Strategic Partner">Strategic Partner</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
                <div className="fld">
                  <label htmlFor="pp-web">Website</label>
                  <input id="pp-web" ref={websiteRef} type="url" placeholder="https://" autoComplete="url" />
                </div>
                <div className={invalid.has('message') ? 'fld full bad' : 'fld full'}>
                  <label htmlFor="pp-msg">How would you like to work with us? *</label>
                  <textarea
                    id="pp-msg"
                    ref={messageRef}
                    required
                    placeholder="Tell us about your business, your clients and the kinds of projects you have in mind."
                  />
                </div>
                <label className="agree">
                  <input ref={agreeRef} type="checkbox" required />
                  <span>I agree to be contacted about the Bluesoft Partner Program.</span>
                </label>
                {hasFailed && (
                  <p className="form-error full" role="alert">
                    Your application was not sent. Please try again, or write to us at <a href={emailHref}>{company.email}</a>.
                  </p>
                )}
                <button type="submit" className="btn btn-a" disabled={isSending}>
                  {isSending ? 'Sending…' : 'Submit Application'}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
