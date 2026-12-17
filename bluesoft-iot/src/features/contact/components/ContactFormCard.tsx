import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'
import { company, emailHref } from '@/config/company'
import { useContactForm } from '../hooks/useContactForm'

const serviceOptions = [
  'Custom Software',
  'AI & Machine Learning',
  'IoT Solutions',
  'Cloud & DevOps',
  'Mobile Apps',
  'Data & Analytics',
]

const budgetOptions = [
  'Under RM 50,000',
  'RM 50,000 – RM 150,000',
  'RM 150,000 – RM 500,000',
  'RM 500,000+',
  'Not sure yet',
]

const timelineOptions = ['As soon as possible', 'Within 1–3 months', '3–6 months', 'Just exploring']

export function ContactFormCard() {
  const {
    values,
    errors,
    handleChange,
    handleConsentChange,
    handleBlur,
    toggleService,
    handleSubmit,
    reset,
    isSubmitting,
    isSent,
    hasFailed,
    outcome,
    submittedEmail,
  } = useContactForm()

  if (isSent) {
    return (
      <div className="fcard rv">
        <div className="done" role="status" aria-live="polite">
          <div className="tick">
            <InlineSvg className="ic" {...siteIcons['misc.check']} />
          </div>
          {outcome === 'sent' ? (
            <>
              <h3>Thank you, we have your enquiry</h3>
              <p>
                We will reply to <b>{submittedEmail}</b> within one business day.
              </p>
            </>
          ) : (
            <>
              <h3>One last step: press send</h3>
              <p>
                Your email app should now be open with your enquiry filled in. Send it and we will reply to{' '}
                <b>{submittedEmail}</b> within one business day. If nothing opened, write to us at{' '}
                <a href={emailHref}>{company.email}</a>.
              </p>
            </>
          )}
          <button type="button" className="btn btn-o" onClick={reset}>
            Back to the form
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fcard rv">
      <h3>Project Enquiry</h3>
      <p className="lead">
        Fields marked <span style={{ color: 'var(--accent)', fontWeight: 700 }}>*</span> are required.
      </p>
      <form noValidate onSubmit={handleSubmit}>
        <div className="frow">
          <div className={`fld${errors.name ? ' err' : ''}`}>
            <label htmlFor="f-name">
              Full name <i>*</i>
            </label>
            <input
              id="f-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur('name')}
              required
            />
            {errors.name && <span className="msg">{errors.name}</span>}
          </div>
          <div className={`fld${errors.email ? ' err' : ''}`}>
            <label htmlFor="f-email">
              Work email <i>*</i>
            </label>
            <input
              id="f-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur('email')}
              required
            />
            {errors.email && <span className="msg">{errors.email}</span>}
          </div>
        </div>

        <div className="frow">
          <div className={`fld${errors.phone ? ' err' : ''}`}>
            <label htmlFor="f-phone">Phone / WhatsApp</label>
            <input
              id="f-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+60 12-345 6789"
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur('phone')}
            />
            {errors.phone && <span className="msg">{errors.phone}</span>}
          </div>
          <div className="fld">
            <label htmlFor="f-co">Company</label>
            <input
              id="f-co"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Company name"
              value={values.company}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="fld">
          <span className="lb">I&rsquo;m interested in</span>
          <div className="svc-chips" role="group" aria-label="Services of interest">
            {serviceOptions.map((service) => (
              <label key={service}>
                <input
                  type="checkbox"
                  checked={values.services.includes(service)}
                  onChange={() => toggleService(service)}
                />
                <span>{service}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="frow">
          <div className="fld">
            <label htmlFor="f-budget">Estimated budget</label>
            <select id="f-budget" name="budget" value={values.budget} onChange={handleChange}>
              <option value="">Select a range</option>
              {budgetOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
          <div className="fld">
            <label htmlFor="f-time">Preferred timeline</label>
            <select id="f-time" name="timeline" value={values.timeline} onChange={handleChange}>
              <option value="">Select a timeline</option>
              {timelineOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>

        <div className={`fld${errors.message ? ' err' : ''}`}>
          <label htmlFor="f-msg">
            Tell us about your project <i>*</i>
          </label>
          <textarea
            id="f-msg"
            name="message"
            placeholder="What are you trying to build or solve? Include any goals, users, integrations or deadlines."
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur('message')}
            required
            minLength={10}
          />
          {errors.message && <span className="msg">{errors.message}</span>}
        </div>

        <div className={`fld${errors.consent ? ' err' : ''}`} style={{ marginBottom: 0 }}>
          <label className="consent" htmlFor="f-ok">
            <input id="f-ok" name="consent" type="checkbox" checked={values.consent} onChange={handleConsentChange} required />
            <span>
              I agree to be contacted about my enquiry.
            </span>
          </label>
          {errors.consent && <span className="msg">{errors.consent}</span>}
        </div>

        <button type="submit" className="btn btn-a" disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Send Message'}{' '}
          <InlineSvg className="ic" {...siteIcons['footer.send']} />
        </button>
        {hasFailed && (
          <p className="form-error" role="alert">
            Your message was not sent. Please try again, or write to us at <a href={emailHref}>{company.email}</a>.
          </p>
        )}
        <p className="fnote">We never share your details. Typical reply time: under one business day.</p>
      </form>
    </div>
  )
}
