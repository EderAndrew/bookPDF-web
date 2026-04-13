import { Users } from 'lucide-react'
import { RoleBadge } from './RoleBadge'
import { Button } from '@shared/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@shared/components/ui/select'
import { Skeleton } from '@shared/components/ui/skeleton'
import { LoadingSpinner } from '@shared/components/LoadingSpinner'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@shared/components/ui/alert-dialog'
import { formatDate } from '@shared/utils/formatDate'
import { useUsers } from '../hooks/useUsers'
import { useUpdateRole } from '../hooks/useUpdateRole'
import { useRemoveUser } from '../hooks/useRemoveUser'
import { useAppSelector } from '@/app/store'
import type { UserRole } from '@shared/types'

export function UserTable() {
  const { data: users, isLoading } = useUsers()
  const { mutate: updateRole, isPending: isUpdating } = useUpdateRole()
  const { mutate: removeUser, isPending: isRemoving } = useRemoveUser()
  const currentUser = useAppSelector((state) => state.auth.user)

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => <Skeleton key={i} className="h-14 w-full rounded-lg" />)}
      </div>
    )
  }

  if (!users || users.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-muted-foreground">
        <Users className="h-12 w-12 opacity-40" />
        <p>No team members yet.</p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-muted/50 text-muted-foreground">
          <tr>
            <th className="text-left px-4 py-3 font-medium">Member</th>
            <th className="text-left px-4 py-3 font-medium">Role</th>
            <th className="text-left px-4 py-3 font-medium">Joined</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y">
          {users.map((user) => {
            const isCurrentUser = user.id === currentUser?.id
            return (
              <tr key={user.id} className="hover:bg-muted/20">
                <td className="px-4 py-3">
                  <p className="font-medium">{user.name || user.email}</p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </td>
                <td className="px-4 py-3">
                  {isCurrentUser ? (
                    <RoleBadge role={user.role} />
                  ) : (
                    <Select
                      value={user.role}
                      onValueChange={(v) => updateRole({ userId: user.id, role: v as UserRole })}
                      disabled={isUpdating}
                    >
                      <SelectTrigger className="w-28 h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="member">Member</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                </td>
                <td className="px-4 py-3 text-muted-foreground">{formatDate(user.createdAt)}</td>
                <td className="px-4 py-3 text-right">
                  {!isCurrentUser && (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" disabled={isRemoving}>
                          {isRemoving ? <LoadingSpinner size="sm" /> : 'Remove'}
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Remove member?</AlertDialogTitle>
                          <AlertDialogDescription>
                            {user.email} will lose access to this workspace immediately.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            onClick={() => removeUser(user.id)}
                          >
                            Remove
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
