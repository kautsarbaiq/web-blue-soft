import { apiEndpoints } from '@/services/api/apiEndpoints'
import { axiosInstance } from '@/services/api/axiosInstance'
import type { AuthUser, LoginCredentials } from '../types/auth.types'

export async function login(credentials: LoginCredentials): Promise<AuthUser> {
  const { data } = await axiosInstance.post<AuthUser>(apiEndpoints.auth.login, credentials)
  return data
}
