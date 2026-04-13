import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppSelector } from '@/app/store'
import type { UserRole } from '@shared/types'

interface AuthGuardOptions {
  requiredRole?: UserRole
}

export function useAuthGuard(options: AuthGuardOptions = {}) {
  const navigate = useNavigate()
  const { token, user } = useAppSelector((state) => state.auth)

  useEffect(() => {
    if (!token || !user) {
      navigate('/login', { replace: true })
      return
    }
    if (options.requiredRole === 'admin' && user.role !== 'admin') {
      navigate('/', { replace: true })
    }
  }, [token, user, navigate, options.requiredRole])

  return { isAuthenticated: !!token, user }
}
