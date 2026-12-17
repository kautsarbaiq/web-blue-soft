import { emailHref } from '@/config/company'
import { InlineSvg } from '@/components/common/InlineSvg'
import { siteIcons } from '@/assets/icons/siteIcons'
import type { JobOpening } from '../types/job.types'

interface JobCardProps {
  job: JobOpening
  isOpen: boolean
  onToggle: () => void
}

export function JobCard({ job, isOpen, onToggle }: JobCardProps) {
  return (
    <div className={`job${isOpen ? ' open' : ''}`}>
      <button type="button" className="jh" onClick={onToggle} aria-expanded={isOpen}>
        <span className="ibox">
          <InlineSvg className="ic" {...siteIcons[job.iconKey]} />
        </span>
        <span className="tt">
          <h3>{job.title}</h3>
          <span className="jmeta">
            <span>
              <InlineSvg className="ic" {...siteIcons['footer.location']} /> {job.location}
            </span>
            <span>
              <InlineSvg className="ic" {...siteIcons['ribbon.projects']} /> {job.type}
            </span>
            <span>
              <InlineSvg className="ic" {...siteIcons['ribbon.experience']} /> {job.level}
            </span>
          </span>
        </span>
        <span className="tog">
          <InlineSvg className="ic" {...siteIcons['nav.chevron']} />
        </span>
      </button>

      <div className="jb">
        <div>
          <div className="jbi">
            <p className="sum">{job.summary}</p>
            <div className="jgrid">
              <div className="blk">
                <h5>Responsibilities</h5>
                <ul>
                  {job.responsibilities.map((item) => (
                    <li key={item}>
                      <InlineSvg className="ic" {...siteIcons['misc.check']} /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="blk">
                <h5>What we&rsquo;re looking for</h5>
                <ul>
                  {job.requirements.map((item) => (
                    <li key={item}>
                      <InlineSvg className="ic" {...siteIcons['misc.check']} /> {item}
                    </li>
                  ))}
                </ul>
                <div className="tgrp">
                  <small>Benefits</small>
                  <div className="tags">
                    {job.benefits.map((benefit) => (
                      <span key={benefit}>{benefit}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="jf">
              <div className="bg">
                <b>{job.department}</b>
              </div>
              <a
                href={`${emailHref}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                className="btn btn-d"
              >
                Apply Now <InlineSvg className="ic" {...siteIcons['hdr.arrowRight']} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
