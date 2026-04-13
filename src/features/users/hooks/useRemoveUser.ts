import { useMutation, useQueryClient } from '@tanstack/react-query'
import { usersApi } from '../services/usersApi'
import { queryKeys } from '@shared/services/queryKeys'
import { useToast } from '@shared/hooks/useToast'

export function useRemoveUser() {
  const qc = useQueryClient()
  const { toastSuccess } = useToast()

  return useMutation({
    mutationFn: usersApi.removeUser,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.users.list() })
      toastSuccess('User removed.')
    },
  })
}
