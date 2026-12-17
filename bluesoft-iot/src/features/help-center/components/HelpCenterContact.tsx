import { company as companyInfo, emailHref, mobileHref, officeHref } from '@/config/company'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useEnquiry } from '@/hooks/useEnquiry'

export function HelpCenterContact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState('General question')
  const [company, setCompany] = useState('')
  const [message, setMessage] = useState('')
  const { submit, isSending, hasFailed, outcome } = useEnquiry()

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    submit({
      subject: `Help Center: ${topic}`,
      replyTo: email.trim(),
      fields: [
        ['Name', name],
        ['Email', email],
        ['Topic', topic],
        ['Company', company],
      ],
      message,
    })
  }

  return (
    <section className="sec alt" id="contact-support">
      <div className="wrap center rv">
        <span className="eyebrow">Still Need Help?</span>
        <h2 className="title">Talk to Our Support Team</h2>
        <p className="lead">Pick the channel that suits you &mdash; a real person will get back to you.</p>

        <div className="hc-contact">
          <div>
            <div className="hc-ch">
              <div className="ibox">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
                  <polyline points="22 6 12 13 2 6" />
                </svg>
              </div>
              <div>
                <b>Email Support</b>
                <span>Best for detailed questions and attachments.</span>
                <a className="lnk" href={emailHref}>
                  {companyInfo.email}
                </a>
              </div>
            </div>
            <div className="hc-ch">
              <div className="ibox">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <b>Call Us</b>
                <span>Speak directly with our team.</span>
                <a className="lnk ln" href={mobileHref}>
                  {companyInfo.mobileLabel}
                </a>
                <a className="lnk ln" href={officeHref}>
                  {companyInfo.officeLabel}
                </a>
              </div>
            </div>
            <div className="hc-ch">
              <div className="ibox">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <b>Visit Our Office</b>
                <span>{companyInfo.addressLines.join(' ')} &mdash; by appointment.</span>
                <Link className="lnk" to="/contact">
                  Book a meeting &rarr;
                </Link>
              </div>
            </div>
          </div>

          <form className="hc-form" onSubmit={handleSubmit}>
            <h3>Send us a message</h3>
            <p>Fill in the details and we will reply within one business day.</p>
            <div className="row">
              <div className="f">
                <label htmlFor="hf-n">Full name</label>
                <input id="hf-n" required placeholder="Jane Tan" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="f">
                <label htmlFor="hf-e">Email address</label>
                <input
                  id="hf-e"
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="row">
              <div className="f">
                <label htmlFor="hf-c">Topic</label>
                <select id="hf-c" value={topic} onChange={(e) => setTopic(e.target.value)}>
                  <option>General question</option>
                  <option>Request a quote</option>
                  <option>Technical support</option>
                  <option>Billing &amp; contracts</option>
                  <option>Security &amp; compliance</option>
                  <option>Partnership</option>
                </select>
              </div>
              <div className="f">
                <label htmlFor="hf-o">Company (optional)</label>
                <input id="hf-o" placeholder="Your organisation" value={company} onChange={(e) => setCompany(e.target.value)} />
              </div>
            </div>
            <div className="f">
              <label htmlFor="hf-m">How can we help?</label>
              <textarea
                id="hf-m"
                required
                placeholder="Describe your question or issue&hellip;"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
            <button className="btn btn-a" type="submit" disabled={isSending}>
              {isSending ? 'Sending…' : 'Send Message'}{' '}
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
            {outcome === 'sent' ? (
              <div className="hc-ok on" role="status">
                Thank you, we have your message. We will reply to your email within one business day.
              </div>
            ) : null}
            {hasFailed ? (
              <p className="form-error" role="alert">
                Your message was not sent. Please try again, or write to us at <a href={emailHref}>{companyInfo.email}</a>.
              </p>
            ) : null}
            {outcome === 'mail-app' ? (
              <div className="hc-ok on" role="status">
                Your email app should now be open with your message filled in. Press send and we will reply within one business
                day. If nothing opened, write to us at <a href={emailHref}>{companyInfo.email}</a>.
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  )
}
