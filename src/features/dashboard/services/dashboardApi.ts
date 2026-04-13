import httpClient from '@shared/services/httpClient'
import type { DashboardStats } from '@shared/types'

export const dashboardApi = {
  getStats: () =>
    httpClient.get<DashboardStats>('/dashboard/stats').then((r) => r.data),
}
