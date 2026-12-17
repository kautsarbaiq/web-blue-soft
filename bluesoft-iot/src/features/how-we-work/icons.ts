import type { SiteIcon } from '@/assets/icons/siteIcons'

export const hwwIcons: Record<string, SiteIcon> = {
  search: { viewBox: '0 0 24 24', icon: '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>' },
  pencil: {
    viewBox: '0 0 24 24',
    icon: '<path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"></path>',
  },
  code: { viewBox: '0 0 24 24', icon: '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>' },
  flask: { viewBox: '0 0 24 24', icon: '<path d="M9 3h6"></path><path d="M10 3v6L4 20h16l-6-11V3"></path>' },
  rocket: {
    viewBox: '0 0 24 24',
    icon:
      '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.1 2.1 0 0 0-2.9-.1z"></path><path d="M12 15l-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z"></path>',
  },
  focus: {
    viewBox: '0 0 24 24',
    icon:
      '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4"></circle><line x1="4.9" y1="4.9" x2="9.2" y2="9.2"></line><line x1="14.8" y1="14.8" x2="19.1" y2="19.1"></line><line x1="14.8" y1="9.2" x2="19.1" y2="4.9"></line><line x1="4.9" y1="19.1" x2="9.2" y2="14.8"></line>',
  },
  target: {
    viewBox: '0 0 24 24',
    icon: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>',
  },
  refresh: {
    viewBox: '0 0 24 24',
    icon: '<polyline points="23 4 23 10 17 10"></polyline><path d="M20.5 15a9 9 0 1 1-2.1-9.4L23 10"></path>',
  },
  shieldCheck: { viewBox: '0 0 24 24', icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>' },
  users: {
    viewBox: '0 0 24 24',
    icon:
      '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
  },
  concentric: {
    viewBox: '0 0 24 24',
    icon: '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>',
  },
  layers: {
    viewBox: '0 0 24 24',
    icon:
      '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
  },
  clock: { viewBox: '0 0 24 24', icon: '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>' },
  check: { viewBox: '0 0 24 24', icon: '<polyline points="20 6 9 17 4 12"></polyline>' },
  arrowRight: { viewBox: '0 0 24 24', icon: '<line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline>' },
  chevronDown: { viewBox: '0 0 24 24', icon: '<polyline points="6 9 12 15 18 9"></polyline>' },
  message: { viewBox: '0 0 24 24', icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>' },
  calendar: {
    viewBox: '0 0 24 24',
    icon:
      '<rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>',
  },
  lock: { viewBox: '0 0 24 24', icon: '<rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>' },
  doc: {
    viewBox: '0 0 24 24',
    icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline>',
  },
}
