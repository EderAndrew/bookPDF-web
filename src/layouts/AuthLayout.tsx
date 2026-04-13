import { Navigate, Outlet } from 'react-router-dom'
import { Bot } from 'lucide-react'
import { useAppSelector } from '@/app/store'

export function AuthLayout() {
  const token = useAppSelector((state) => state.auth.token)
  if (token) return <Navigate to="/" replace />

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Bot className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold">ChatBook</span>
        </div>
        <Outlet />
      </div>
    </div>
  )
}
