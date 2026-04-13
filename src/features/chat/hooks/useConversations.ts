import { useQuery } from '@tanstack/react-query'
import { chatApi } from '../services/chatApi'
import { queryKeys } from '@shared/services/queryKeys'

export function useConversations() {
  return useQuery({
    queryKey: queryKeys.conversations.list(),
    queryFn: async () => {
      const response = await chatApi.listConversations()
      return response.data
    },
  })
}
