import axios, { AxiosError, AxiosResponse } from 'axios'
import type { ApiError } from '@shared/types'

// Store reference — injected after store creation to avoid circular imports
let getToken: (() => string | null) | null = null
let onUnauthorized: (() => void) | null = null
let onApiError: ((error: ApiError) => void) | null = null

export function configureHttpClient(options: {
  getToken: () => string | null
  onUnauthorized: () => void
  onApiError: (error: ApiError) => void
}) {
  getToken = options.getToken
  onUnauthorized = options.onUnauthorized
  onApiError = options.onApiError
}

const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000',
  headers: { 'Content-Type': 'application/json' },
})

// Request interceptor — inject JWT
httpClient.interceptors.request.use((config) => {
  const token = getToken?.()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor — normalize errors
httpClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError<{ statusCode?: number; code?: string; message?: string }>) => {
    const status = error.response?.status ?? 0
    const data = error.response?.data

    const apiError: ApiError = {
      status,
      code: data?.code ?? 'UNKNOWN_ERROR',
      message: data?.message ?? error.message ?? 'An unexpected error occurred.',
      details: data,
    }

    if (status === 401) {
      onUnauthorized?.()
    } else {
      onApiError?.(apiError)
    }

    return Promise.reject(apiError)
  },
)

export default httpClient
