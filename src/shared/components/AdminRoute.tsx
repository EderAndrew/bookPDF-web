import { type ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAppSelector } from '@/app/store'

export function AdminRoute({ children }: { children: ReactNode }) {
  const user = useAppSelector((state) => state.auth.user)
  if (!user || user.role !== 'admin') return <Navigate to="/" replace />
  return <>{children}</>
}
