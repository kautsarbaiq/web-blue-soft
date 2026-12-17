interface Service {
  label: string
  uptime: string
}

const services: Service[] = [
  { label: 'Cloud Platform', uptime: '99.99%' },
  { label: 'IoT Gateway', uptime: '99.97%' },
  { label: 'API Services', uptime: '99.98%' },
  { label: 'Dashboards & Analytics', uptime: '99.95%' },
]

export function SupportStatus() {
  return (
    <section className="sec band" id="status">
      <div className="wrap" style={{ display: 'block', maxWidth: 1240 }}>
        <div className="center">
          <span className="eyebrow">System Status</span>
          <h2 className="title">All systems operational</h2>
          <p className="lead">
            Live availability of our hosted platforms. Incidents and maintenance windows are posted here.
          </p>
        </div>
        <div className="status">
          {services.map((service) => (
            <div className="sv" key={service.label}>
              <b>
                <i />
                {service.label}
              </b>
              <span>Operational &middot; {service.uptime} uptime</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
