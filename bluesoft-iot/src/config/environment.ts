interface Environment {
  apiBaseUrl: string
  appEnv: string
}

export const env: Environment = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000/api',
  appEnv: import.meta.env.VITE_APP_ENV ?? 'development',
}
