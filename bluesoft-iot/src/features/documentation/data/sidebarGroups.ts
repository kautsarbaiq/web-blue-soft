export interface SidebarLink {
  id: string
  label: string
  icon: string
}

export interface SidebarGroup {
  heading: string
  links: SidebarLink[]
}

export const sidebarGroups: SidebarGroup[] = [
  {
    heading: 'Getting Started',
    links: [
      {
        id: 'overview',
        label: 'Overview',
        icon: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>',
      },
      {
        id: 'quick-start',
        label: 'Quick Start',
        icon: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>',
      },
      {
        id: 'concepts',
        label: 'Core Concepts',
        icon: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
      },
    ],
  },
  {
    heading: 'Platform',
    links: [
      {
        id: 'authentication',
        label: 'Authentication',
        icon: '<path d="M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>',
      },
      {
        id: 'devices',
        label: 'Connecting Devices',
        icon: '<rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"></path>',
      },
      {
        id: 'ai-services',
        label: 'AI Services',
        icon: '<rect x="3" y="8" width="18" height="12" rx="3"></rect><path d="M12 8V4"></path><circle cx="12" cy="3" r="1"></circle><circle cx="9" cy="14" r="1.2"></circle><circle cx="15" cy="14" r="1.2"></circle>',
      },
      {
        id: 'webhooks',
        label: 'Webhooks',
        icon: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path>',
      },
    ],
  },
  {
    heading: 'Reference',
    links: [
      {
        id: 'api-reference',
        label: 'API Reference',
        icon: '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>',
      },
      {
        id: 'errors',
        label: 'Errors & Limits',
        icon: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>',
      },
      {
        id: 'sdks',
        label: 'SDKs & CLI',
        icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>',
      },
    ],
  },
  {
    heading: 'Operations',
    links: [
      {
        id: 'security',
        label: 'Security',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline>',
      },
      {
        id: 'deployment',
        label: 'Deployment',
        icon: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>',
      },
      {
        id: 'changelog',
        label: 'Changelog',
        icon: '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',
      },
      {
        id: 'faq',
        label: 'FAQ',
        icon: '<circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line>',
      },
    ],
  },
]
