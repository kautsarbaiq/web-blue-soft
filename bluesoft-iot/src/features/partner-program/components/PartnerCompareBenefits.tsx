const CHECK = (
  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

const CROSS = (
  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)

type Cell = { kind: 'yes' } | { kind: 'no' } | { kind: 'text'; value: string }

interface Row {
  label: string
  referral: Cell
  reseller: Cell
  strategic: Cell
}

const ROWS: Row[] = [
  { label: 'Lead & deal registration', referral: { kind: 'yes' }, reseller: { kind: 'yes' }, strategic: { kind: 'yes' } },
  { label: 'Partner portal access', referral: { kind: 'yes' }, reseller: { kind: 'yes' }, strategic: { kind: 'yes' } },
  { label: 'Revenue share', referral: { kind: 'text', value: 'Up to 10%' }, reseller: { kind: 'text', value: 'Up to 15%' }, strategic: { kind: 'text', value: 'Custom' } },
  { label: 'Sales & technical training', referral: { kind: 'no' }, reseller: { kind: 'yes' }, strategic: { kind: 'yes' } },
  { label: 'Solution architect co-selling', referral: { kind: 'no' }, reseller: { kind: 'yes' }, strategic: { kind: 'yes' } },
  { label: 'Joint marketing & case studies', referral: { kind: 'no' }, reseller: { kind: 'yes' }, strategic: { kind: 'yes' } },
  { label: 'Dedicated partner manager', referral: { kind: 'no' }, reseller: { kind: 'yes' }, strategic: { kind: 'yes' } },
  { label: 'White-label delivery', referral: { kind: 'no' }, reseller: { kind: 'no' }, strategic: { kind: 'yes' } },
  { label: 'Executive sponsor', referral: { kind: 'no' }, reseller: { kind: 'no' }, strategic: { kind: 'yes' } },
]

function CellView({ cell, highlight }: { cell: Cell; highlight?: boolean }) {
  if (cell.kind === 'yes') {
    return <td className={highlight ? 'y hl' : 'y'}>{CHECK}</td>
  }
  if (cell.kind === 'no') {
    return <td className={highlight ? 'n hl' : 'n'}>{CROSS}</td>
  }
  return <td className={highlight ? 'hl' : undefined}>{cell.value}</td>
}

export function PartnerCompareBenefits() {
  return (
    <section className="sec alt" id="compare">
      <div className="wrap center">
        <span className="eyebrow">Compare Benefits</span>
        <h2 className="title">See What Each Tier Includes</h2>
        <p className="lead">
          Every tier starts with the essentials; higher tiers add deeper collaboration and commercial support.
        </p>
        <div className="cmp-w rv">
          <table className="cmp">
            <thead>
              <tr>
                <th>Benefit</th>
                <th>Referral</th>
                <th className="hl">Reseller</th>
                <th>Strategic</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label}>
                  <th>{row.label}</th>
                  <CellView cell={row.referral} />
                  <CellView cell={row.reseller} highlight />
                  <CellView cell={row.strategic} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
