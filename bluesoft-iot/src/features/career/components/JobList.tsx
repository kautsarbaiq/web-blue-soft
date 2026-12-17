import { emailHref } from '@/config/company'
import { useState } from 'react'
import { jobOpenings } from '../data/jobs'
import { JobCard } from './JobCard'

export function JobList() {
  const [openId, setOpenId] = useState<string | null>(jobOpenings[0]?.id ?? null)

  return (
    <section className="sec alt" id="openings">
      <div className="wrap center">
        <span className="eyebrow">Open Roles</span>
        <h2 className="title">Current Openings at Bluesoft</h2>
        <p className="lead">
          Sample roles below reflect the kind of work we hire for &mdash; reach out even if the exact title isn&rsquo;t
          listed.
        </p>
        <div className="jobs">
          {jobOpenings.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isOpen={openId === job.id}
              onToggle={() => setOpenId((prev) => (prev === job.id ? null : job.id))}
            />
          ))}
        </div>
        <p className="career-note">
          Don&rsquo;t see the right role?{' '}
          <a href={`${emailHref}?subject=General%20Application`}>Send us your resume anyway</a>.
        </p>
      </div>
    </section>
  )
}
