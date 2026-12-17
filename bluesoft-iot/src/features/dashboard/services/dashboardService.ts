import { apiEndpoints } from '@/services/api/apiEndpoints'
import { axiosInstance } from '@/services/api/axiosInstance'

export interface DashboardStats {
  totalUsers: number
  activeSessions: number
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const { data } = await axiosInstance.get<DashboardStats>(apiEndpoints.dashboard.stats)
  return data
}
