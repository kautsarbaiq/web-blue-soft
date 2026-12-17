import type { SiteIcon } from '@/assets/icons/siteIcons'

export interface ServiceStat {
  to: number
  suffix?: string
  label: string
}

export interface ServiceOfferCard {
  icon: SiteIcon
  title: string
  desc: string
}

export interface ServiceFeat {
  icon: SiteIcon
  title: string
  desc: string
}

export interface ServiceFaq {
  q: string
  a: string
}

export interface ServiceProcessStep {
  title: string
  desc: string
}

export interface ServiceFactsRow {
  label: string
  value: string
}

export interface ServiceData {
  slug: string
  metaTitle: string
  metaDescription: string
  heroTag: string
  heroTitlePrefix: string
  heroTitleEm: string
  heroLede: string
  stats: ServiceStat[]
  overviewEyebrow: string
  overviewTitle: string
  overviewParagraphs: string[]
  overviewChecks: string[]
  factsEyebrow: string
  factsRows: ServiceFactsRow[]
  offerEyebrow: string
  offerTitle: string
  offerLead: string
  offerCards: ServiceOfferCard[]
  whyEyebrow: string
  whyTitle: string
  whyLead: string
  whyFeats: ServiceFeat[]
  techStack: string[]
  processTitle: string
  processSteps: ServiceProcessStep[]
  faqEyebrow: string
  faqTitle: string
  faqLead: string
  faqs: ServiceFaq[]
  relatedSlugs: string[]
}
