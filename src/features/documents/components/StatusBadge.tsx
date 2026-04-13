import { Badge } from '@shared/components/ui/badge'
import { LoadingSpinner } from '@shared/components/LoadingSpinner'
import type { DocumentStatus } from '@shared/types'

interface StatusBadgeProps {
  status: DocumentStatus
}

const statusConfig: Record<DocumentStatus, { label: string; variant: 'muted' | 'warning' | 'success' | 'destructive' }> = {
  pending: { label: 'Pending', variant: 'muted' },
  processing: { label: 'Processing', variant: 'warning' },
  ready: { label: 'Ready', variant: 'success' },
  failed: { label: 'Failed', variant: 'destructive' },
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const { label, variant } = statusConfig[status]
  return (
    <Badge variant={variant} className="gap-1">
      {status === 'processing' && <LoadingSpinner size="sm" className="h-3 w-3" />}
      {label}
    </Badge>
  )
}
