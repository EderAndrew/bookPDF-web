import { FileText, MessageSquare, Zap } from 'lucide-react'
import { StatCard } from '../components/StatCard'
import { useDashboardStats } from '../hooks/useDashboardStats'
import { Skeleton } from '@shared/components/ui/skeleton'
import { useAppSelector } from '@/app/store'

export function DashboardPage() {
  const { data: stats, isLoading } = useDashboardStats()
  const user = useAppSelector((state) => state.auth.user)
  const tenant = useAppSelector((state) => state.auth.tenant)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Welcome back{user?.name ? `, ${user.name.split(' ')[0]}` : ''}!
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {tenant?.name} workspace overview
        </p>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((i) => <Skeleton key={i} className="h-32 rounded-lg" />)}
        </div>
      ) : stats ? (
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard
            label="Total Documents"
            value={stats.totalDocuments}
            icon={FileText}
            description="PDF documents uploaded"
          />
          <StatCard
            label="Chat Sessions"
            value={stats.totalConversations}
            icon={MessageSquare}
            description="Conversations started"
          />
          <StatCard
            label="AI Usage"
            value={
              stats.aiUsage.tokensConsumed != null
                ? `${stats.aiUsage.tokensConsumed.toLocaleString()} tokens`
                : stats.aiUsage.questionsAsked
            }
            icon={Zap}
            description={
              stats.aiUsage.tokensConsumed != null
                ? 'Tokens consumed'
                : 'Questions asked'
            }
          />
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 py-16 text-muted-foreground">
          <p>No usage data yet. Upload documents and start chatting!</p>
        </div>
      )}
    </div>
  )
}
