import { company, emailHref } from '@/config/company'

const FAQS = [
  {
    q: 'Is there a cost to join the partner program?',
    a: 'No. Joining is free. We invest in your success through enablement, pre-sales support and joint marketing, and we only succeed when you do.',
  },
  {
    q: 'How does deal registration work?',
    a: 'Submit the opportunity through the partner portal with the client and project details. Once approved, the deal is protected for you for the agreed registration period, so there is no conflict with our own sales team.',
  },
  {
    q: 'When and how are commissions paid?',
    a: 'Commission is calculated on closed and paid project value and settled on a regular schedule, with a clear statement for each payment. Exact terms are set out in your partner agreement.',
  },
  {
    q: 'Do I need technical staff to become a partner?',
    a: 'Not for the Referral tier. Our solution architects handle technical discovery and scoping. Reseller and Strategic partners benefit from having some technical capability, and we provide training to build it.',
  },
  {
    q: 'Can I move up to a higher tier later?',
    a: 'Yes. Many partners start with referrals and grow into co-selling and joint delivery. Your partner manager will review progress with you and discuss when it makes sense to step up.',
  },
  {
    q: 'Which industries and technologies do you cover?',
    a: 'We build AI, IoT, cloud, mobile and data solutions for manufacturing, logistics, healthcare, finance, retail and more, across a broad modern technology stack.',
  },
]

export function PartnerFaq() {
  return (
    <section className="sec" id="faq">
      <div className="wrap center">
        <span className="eyebrow">FAQs</span>
        <h2 className="title">Partner Program Questions, Answered</h2>
        <p className="lead">
          Can&rsquo;t find what you are looking for? Email{' '}
          <a href={emailHref} style={{ color: 'var(--accent)', fontWeight: 600 }}>
            {company.email}
          </a>
          .
        </p>
        <div className="faq">
          {FAQS.map((item, i) => (
            <details className="rv" key={item.q} open={i === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
