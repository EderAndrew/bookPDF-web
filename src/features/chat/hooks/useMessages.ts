import { useQuery } from '@tanstack/react-query'
import { chatApi } from '../services/chatApi'
import { queryKeys } from '@shared/services/queryKeys'

export function useMessages(conversationId: string | undefined) {
  return useQuery({
    queryKey: conversationId ? queryKeys.conversations.messages(conversationId) : [],
    queryFn: async () => {
      if (!conversationId) return []
      const response = await chatApi.getMessages(conversationId)
      return response.data
    },
    enabled: !!conversationId,
  })
}
