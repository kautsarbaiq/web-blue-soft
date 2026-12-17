import type { SiteIcon } from '@/assets/icons/siteIcons'
import { industriesIcons } from '@/components/layout/industriesIcons'

export interface IndustryRegistryEntry {
  slug: string
  label: string
  icon: SiteIcon
  path: string
}

const BUILT = new Set([
  'banking-insurance',
  'crm',
  'erp',
  'job-portals',
  'logistics-supply-chain',
  'telecommunications',
  'energy-utilities',
  'sales-applications',
  'pos-systems',
  'ecommerce',
  'travel-hospitality',
  'hospital-management',
  'search-engines',
  'healthcare',
  'real-estate',
  'uae-immigration-systems',
  'ngo-websites',
  'ai-agent-tools',
])

function entry(slug: string, label: string, icon: SiteIcon): IndustryRegistryEntry {
  return { slug, label, icon, path: BUILT.has(slug) ? `/industries/${slug}` : '/#services' }
}

export const industryRegistry: IndustryRegistryEntry[] = [
  entry('banking-insurance', 'Banking & Insurance', industriesIcons.banking),
  entry('ecommerce', 'E-commerce (B2B & B2C)', industriesIcons.ecommerce),
  entry('crm', 'CRM', industriesIcons.crm),
  entry('travel-hospitality', 'Travel & Hospitality', industriesIcons.travel),
  entry('erp', 'Odoo & Custom ERP', industriesIcons.erp),
  entry('hospital-management', 'Hospital Management', industriesIcons.hospital),
  entry('job-portals', 'Job Portals', industriesIcons.jobs),
  entry('search-engines', 'Search Engines', industriesIcons.search),
  entry('logistics-supply-chain', 'Logistics & Supply Chain', industriesIcons.logistics),
  entry('healthcare', 'Healthcare', industriesIcons.healthcare),
  entry('telecommunications', 'Telecommunications', industriesIcons.telecom),
  entry('real-estate', 'Real Estate', industriesIcons.realEstate),
  entry('energy-utilities', 'Energy & Utilities', industriesIcons.energy),
  entry('uae-immigration-systems', 'UAE Immigration Systems', industriesIcons.immigration),
  entry('sales-applications', 'Sales Applications', industriesIcons.sales),
  entry('ngo-websites', 'NGO Websites', industriesIcons.ngo),
  entry('pos-systems', 'POS Systems', industriesIcons.pos),
  entry('ai-agent-tools', 'AI Agent Tools', industriesIcons.aiAgent),
]

export function getIndustryRegistryEntry(slug: string): IndustryRegistryEntry | undefined {
  return industryRegistry.find((item) => item.slug === slug)
}
