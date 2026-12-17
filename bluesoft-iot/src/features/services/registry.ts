export interface ServiceRegistryEntry {
  slug: string
  label: string
  path: string
}

export const serviceRegistry: ServiceRegistryEntry[] = [
  { slug: 'custom-software', label: 'Custom Software Development', path: '/services/custom-software' },
  { slug: 'mobile-apps', label: 'Mobile & Web Apps', path: '/services/mobile-apps' },
  { slug: 'penetration-testing', label: 'Penetration Testing Service', path: '/services/penetration-testing' },
  { slug: 'ai-machine-learning', label: 'AI & Machine Learning', path: '/services/ai-machine-learning' },
  { slug: 'iot-platforms', label: 'IoT Platforms', path: '/services/iot-platforms' },
  { slug: 'data-analytics', label: 'Data & Analytics', path: '/services/data-analytics' },
  { slug: 'cloud-devops', label: 'Cloud & DevOps', path: '/services/cloud-devops' },
  { slug: 'data-engineering', label: 'Data Engineering', path: '/services/data-engineering' },
  { slug: 'managed-support', label: 'Managed Support', path: '/services/managed-support' },
]

export function getServiceRegistryEntry(slug: string): ServiceRegistryEntry | undefined {
  return serviceRegistry.find((item) => item.slug === slug)
}
