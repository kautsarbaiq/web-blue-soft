import type { IndustryData } from '../types/industry.types'
import { aiAgentTools } from './ai-agent-tools'
import { bankingInsurance } from './banking-insurance'
import { crm } from './crm'
import { ecommerce } from './ecommerce'
import { energyUtilities } from './energy-utilities'
import { erp } from './erp'
import { healthcare } from './healthcare'
import { hospitalManagement } from './hospital-management'
import { jobPortals } from './job-portals'
import { logisticsSupplyChain } from './logistics-supply-chain'
import { ngoWebsites } from './ngo-websites'
import { posSystems } from './pos-systems'
import { realEstate } from './real-estate'
import { salesApplications } from './sales-applications'
import { searchEngines } from './search-engines'
import { telecommunications } from './telecommunications'
import { travelHospitality } from './travel-hospitality'
import { uaeImmigrationSystems } from './uae-immigration-systems'

export const industryDataMap: Record<string, IndustryData> = {
  [bankingInsurance.slug]: bankingInsurance,
  [crm.slug]: crm,
  [erp.slug]: erp,
  [jobPortals.slug]: jobPortals,
  [logisticsSupplyChain.slug]: logisticsSupplyChain,
  [telecommunications.slug]: telecommunications,
  [energyUtilities.slug]: energyUtilities,
  [salesApplications.slug]: salesApplications,
  [posSystems.slug]: posSystems,
  [ecommerce.slug]: ecommerce,
  [travelHospitality.slug]: travelHospitality,
  [hospitalManagement.slug]: hospitalManagement,
  [searchEngines.slug]: searchEngines,
  [healthcare.slug]: healthcare,
  [realEstate.slug]: realEstate,
  [uaeImmigrationSystems.slug]: uaeImmigrationSystems,
  [ngoWebsites.slug]: ngoWebsites,
  [aiAgentTools.slug]: aiAgentTools,
}
