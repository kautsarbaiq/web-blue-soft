import { emailHref } from '@/config/company'
import { SplitText } from '@/components/common/SplitText'

const team = [
  {
    initials: 'AH',
    name: 'Aiman Hakim',
    role: 'Founder & CEO',
    bio: 'Leads strategy and client partnerships with 15+ years in enterprise software.',
  },
  {
    initials: 'PM',
    name: 'Priya Menon',
    role: 'Chief Technology Officer',
    bio: 'Owns architecture, engineering quality and our cloud and security standards.',
  },
  {
    initials: 'DT',
    name: 'Daniel Tan',
    role: 'Head of AI & Data',
    bio: 'Builds our machine-learning, computer-vision and generative-AI practice.',
  },
  {
    initials: 'NA',
    name: 'Nurul Aisyah',
    role: 'Head of Delivery',
    bio: 'Keeps every project predictable, transparent and on track from kickoff to launch.',
  },
]

export function Team() {
  return (
    <section className="sec" id="team">
      <div className="wrap center">
        <span className="pill">Meet Our Team</span>
        <h2 className="title">
          <SplitText text="The people behind Bluesoft" />
        </h2>
        <p className="lead">Experienced leaders who stay hands-on with every client engagement.</p>
        <div className="team">
          {team.map((member) => (
            <article className="tm rv" key={member.name}>
              <div className="pic">
                <div className="av2">{member.initials}</div>
              </div>
              <div className="bd">
                <h4>{member.name}</h4>
                <span className="role">{member.role}</span>
                <p>{member.bio}</p>
                <div className="so">
                  <a href={emailHref} aria-label="Email">
                    @
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
