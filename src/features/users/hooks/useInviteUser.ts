import { useMutation, useQueryClient } from '@tanstack/react-query'
import { usersApi } from '../services/usersApi'
import { queryKeys } from '@shared/services/queryKeys'
import { useToast } from '@shared/hooks/useToast'

export function useInviteUser() {
  const qc = useQueryClient()
  const { toastSuccess } = useToast()

  return useMutation({
    mutationFn: ({ email, role }: { email: string; role: 'admin' | 'member' }) =>
      usersApi.inviteUser(email, role),
    onSuccess: (user) => {
      qc.invalidateQueries({ queryKey: queryKeys.users.list() })
      toastSuccess(`Invitation sent to ${user.email}.`)
    },
  })
}
