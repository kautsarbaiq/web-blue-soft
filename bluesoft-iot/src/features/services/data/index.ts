import type { ServiceData } from '../types/service.types'
import { aiMachineLearning } from './ai-machine-learning'
import { cloudDevops } from './cloud-devops'
import { customSoftware } from './custom-software'
import { dataAnalytics } from './data-analytics'
import { dataEngineering } from './data-engineering'
import { iotPlatforms } from './iot-platforms'
import { managedSupport } from './managed-support'
import { mobileApps } from './mobile-apps'

export const serviceDataMap: Record<string, ServiceData> = {
  [customSoftware.slug]: customSoftware,
  [mobileApps.slug]: mobileApps,
  [aiMachineLearning.slug]: aiMachineLearning,
  [iotPlatforms.slug]: iotPlatforms,
  [dataAnalytics.slug]: dataAnalytics,
  [cloudDevops.slug]: cloudDevops,
  [dataEngineering.slug]: dataEngineering,
  [managedSupport.slug]: managedSupport,
}
