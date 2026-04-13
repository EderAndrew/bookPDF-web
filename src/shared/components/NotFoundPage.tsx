import { useNavigate } from 'react-router-dom'
import { Button } from '@shared/components/ui/button'
import { FileQuestion } from 'lucide-react'

export function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4 text-center p-8 max-w-md">
        <FileQuestion className="h-16 w-16 text-muted-foreground" />
        <h1 className="text-3xl font-bold">404 — Page not found</h1>
        <p className="text-muted-foreground">The page you are looking for does not exist.</p>
        <Button onClick={() => navigate('/')}>Back to Dashboard</Button>
      </div>
    </div>
  )
}
