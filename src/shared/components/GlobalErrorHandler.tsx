import { type ReactNode, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { configureHttpClient } from '@shared/services/httpClient'
import { useAppDispatch, useAppSelector } from '@/app/store'
import { clearCredentials } from '@features/auth/store/authSlice'
import { useToast } from '@shared/hooks/useToast'
import type { ApiError } from '@shared/types'

interface GlobalErrorHandlerProps {
  children: ReactNode
}

export function GlobalErrorHandler({ children }: GlobalErrorHandlerProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const token = useAppSelector((state) => state.auth.token)
  const { toastError } = useToast()

  useEffect(() => {
    configureHttpClient({
      getToken: () => token,
      onUnauthorized: () => {
        dispatch(clearCredentials())
        toastError('Your session has expired. Please log in again.')
        navigate('/login', { replace: true })
      },
      onApiError: (error: ApiError) => {
        toastError(error.message)
      },
    })
  }, [token, dispatch, navigate, toastError])

  return <>{children}</>
}
