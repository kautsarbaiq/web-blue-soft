import type { SiteIcon } from '@/assets/icons/siteIcons'

export type CaseStudyCategory = 'iot' | 'ai' | 'data' | 'cloud' | 'edtech' | 'mobile'

export interface CaseStudyResult {
  value: string
  label: string
}

export interface CaseStudy {
  id: string
  no: string
  industry: string
  categories: CaseStudyCategory[]
  scene: SiteIcon
  sceneLabel: string
  location: string
  duration: string
  client: string
  title: string
  challenge: string
  solution: string
  results: CaseStudyResult[]
  quote: string
  quoteAuthor: string
  tags: string[]
}
