import { useQuery } from '@tanstack/react-query'
import { usersApi } from '../services/usersApi'
import { queryKeys } from '@shared/services/queryKeys'

export function useUsers() {
  return useQuery({
    queryKey: queryKeys.users.list(),
    queryFn: async () => {
      const response = await usersApi.listUsers()
      return response.data
    },
  })
}
