import type { SiteIcon } from '@/assets/icons/siteIcons'

export interface IndustryModule {
  icon: SiteIcon
  title: string
  desc: string
}

export interface IndustryFeat {
  icon: SiteIcon
  title: string
  desc: string
}

export interface IndustryUseCase {
  icon: SiteIcon
  tag: string
  title: string
}

export interface IndustryFaq {
  q: string
  a: string
}

export interface IndustryStat {
  to: number
  suffix?: string
  label: string
}

export interface IndustryData {
  slug: string
  metaTitle: string
  metaDescription: string
  heroIcon: SiteIcon
  heroTag: string
  heroTitlePrefix: string
  heroTitleEm: string
  heroLede: string
  stats: IndustryStat[]
  overviewEyebrow: string
  overviewTitle: string
  overviewParagraphs: string[]
  overviewChecks: string[]
  modulesTitle: string
  modulesLead: string
  modules: IndustryModule[]
  whyTitle: string
  whyLead: string
  whyFeats: IndustryFeat[]
  processTitle: string
  processSteps: { title: string; desc: string }[]
  techStack: string[]
  useCasesTitle: string
  useCases: IndustryUseCase[]
  faqs: IndustryFaq[]
  relatedSlugs: string[]
}
