import { useQuery } from '@tanstack/react-query'
import { dashboardApi } from '../services/dashboardApi'
import { queryKeys } from '@shared/services/queryKeys'

export function useDashboardStats() {
  return useQuery({
    queryKey: queryKeys.dashboard.stats,
    queryFn: dashboardApi.getStats,
    staleTime: 30_000,
    refetchInterval: 30_000,
  })
}
