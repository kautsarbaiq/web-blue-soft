import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from '@/utils/constants'
import { getDashboardStats } from '../services/dashboardService'

export function useDashboardStats() {
  return useQuery({ queryKey: [QUERY_KEYS.dashboardStats], queryFn: getDashboardStats })
}
