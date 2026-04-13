import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { chatApi } from '../services/chatApi'
import { queryKeys } from '@shared/services/queryKeys'
import type { ConversationScopeType } from '@shared/types'

export function useCreateConversation() {
  const qc = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (payload: {
      scopeType: ConversationScopeType
      scopeId: string | null
      title?: string
    }) => chatApi.createConversation(payload),
    onSuccess: (conversation) => {
      qc.invalidateQueries({ queryKey: queryKeys.conversations.list() })
      navigate(`/chat/${conversation.id}`)
    },
  })
}
