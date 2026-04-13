import httpClient from '@shared/services/httpClient'
import type { User, PaginatedResponse, UserRole } from '@shared/types'

export const usersApi = {
  listUsers: () =>
    httpClient.get<PaginatedResponse<User>>('/users').then((r) => r.data),

  inviteUser: (email: string, role: UserRole) =>
    httpClient.post<User>('/users/invite', { email, role }).then((r) => r.data),

  updateUserRole: (userId: string, role: UserRole) =>
    httpClient.patch<User>(`/users/${userId}/role`, { role }).then((r) => r.data),

  removeUser: (userId: string) =>
    httpClient.delete<void>(`/users/${userId}`).then((r) => r.data),
}
