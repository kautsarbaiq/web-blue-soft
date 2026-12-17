import type { ReactNode } from 'react'
import type { HelpCenterCategory } from './faqs'

export interface HelpCenterTopic {
  num: string
  category: HelpCenterCategory
  title: string
  count: string
  items: string[]
  icon: ReactNode
}

export const helpCenterTopics: HelpCenterTopic[] = [
  {
    num: '01',
    category: 'start',
    title: 'Getting Started',
    count: '3 articles',
    items: ['Requesting a quote', 'What we need from you', 'Choosing a service'],
    icon: (
      <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      </svg>
    ),
  },
  {
    num: '02',
    category: 'delivery',
    title: 'Projects & Delivery',
    count: '3 articles',
    items: ['Typical project timelines', 'Agile sprints & updates', 'Handover & documentation'],
    icon: (
      <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    num: '03',
    category: 'billing',
    title: 'Billing & Contracts',
    count: '2 articles',
    items: ['Pricing models', 'Invoices & payment terms'],
    icon: (
      <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="1" y="4" width="22" height="16" rx="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
  },
  {
    num: '04',
    category: 'support',
    title: 'Support & Maintenance',
    count: '3 articles',
    items: ['Support plans', 'Reporting an issue', 'Updates & monitoring'],
    icon: (
      <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
  },
  {
    num: '05',
    category: 'security',
    title: 'Security & Data',
    count: '3 articles',
    items: ['How we protect your data', 'NDAs & IP ownership', 'Hosting & compliance'],
    icon: (
      <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    num: '06',
    category: 'tech',
    title: 'AI, IoT & Technology',
    count: '3 articles',
    items: ['Technology stack', 'IoT device integration', 'AI & data readiness'],
    icon: (
      <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="8" width="18" height="12" rx="3" />
        <path d="M12 8V4" />
        <circle cx="12" cy="3" r="1" />
        <circle cx="8.5" cy="14" r="1.2" />
        <circle cx="15.5" cy="14" r="1.2" />
      </svg>
    ),
  },
]
