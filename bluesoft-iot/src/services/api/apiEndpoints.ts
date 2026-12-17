export const apiEndpoints = {
  auth: {
    login: '/auth/login',
    logout: '/auth/logout',
  },
  users: {
    list: '/users',
    byId: (id: string) => `/users/${id}`,
  },
  dashboard: {
    stats: '/dashboard/stats',
  },
} as const
