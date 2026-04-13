import { Badge } from '@shared/components/ui/badge'
import type { UserRole } from '@shared/types'

export function RoleBadge({ role }: { role: UserRole }) {
  return (
    <Badge variant={role === 'admin' ? 'default' : 'secondary'} className="capitalize">
      {role}
    </Badge>
  )
}
