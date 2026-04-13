import httpClient from '@shared/services/httpClient'
import type { AuthResponse, User, Tenant } from '@shared/types'

interface RegisterPayload {
  companyName: string
  email: string
  password: string
}

interface LoginPayload {
  email: string
  password: string
}

export const authApi = {
  register: (payload: RegisterPayload) =>
    httpClient.post<AuthResponse>('/auth/register', payload).then((r) => r.data),

  login: (payload: LoginPayload) =>
    httpClient.post<AuthResponse>('/auth/login', payload).then((r) => r.data),

  logout: () => httpClient.post<void>('/auth/logout').then((r) => r.data),

  getMe: () =>
    httpClient
      .get<{ user: User; tenant: Tenant }>('/auth/me')
      .then((r) => r.data),
}
