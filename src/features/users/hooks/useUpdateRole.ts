import { useMutation, useQueryClient } from '@tanstack/react-query'
import { usersApi } from '../services/usersApi'
import { queryKeys } from '@shared/services/queryKeys'
import type { User, UserRole } from '@shared/types'
import { useToast } from '@shared/hooks/useToast'

export function useUpdateRole() {
  const qc = useQueryClient()
  const { toastSuccess } = useToast()

  return useMutation({
    mutationFn: ({ userId, role }: { userId: string; role: UserRole }) =>
      usersApi.updateUserRole(userId, role),
    onMutate: async ({ userId, role }) => {
      await qc.cancelQueries({ queryKey: queryKeys.users.list() })
      const previous = qc.getQueryData<User[]>(queryKeys.users.list())
      qc.setQueryData<User[]>(queryKeys.users.list(), (prev) =>
        prev?.map((u) => (u.id === userId ? { ...u, role } : u)) ?? [],
      )
      return { previous }
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        qc.setQueryData(queryKeys.users.list(), context.previous)
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.users.list() })
      toastSuccess('Role updated.')
    },
  })
}
