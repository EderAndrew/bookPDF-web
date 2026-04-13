import httpClient from '@shared/services/httpClient'
import type { Conversation, Message, PaginatedResponse, ConversationScopeType } from '@shared/types'

interface CreateConversationPayload {
  scopeType: ConversationScopeType
  scopeId: string | null
  title?: string
}

export const chatApi = {
  listConversations: () =>
    httpClient.get<PaginatedResponse<Conversation>>('/conversations').then((r) => r.data),

  createConversation: (payload: CreateConversationPayload) =>
    httpClient.post<Conversation>('/conversations', payload).then((r) => r.data),

  getMessages: (conversationId: string) =>
    httpClient
      .get<PaginatedResponse<Message>>(`/conversations/${conversationId}/messages`)
      .then((r) => r.data),

  sendMessage: (conversationId: string, content: string) =>
    httpClient
      .post<{ userMessage: Message; assistantMessage: Message }>(
        `/conversations/${conversationId}/messages`,
        { content },
      )
      .then((r) => r.data),

  getStreamUrl: (conversationId: string) =>
    `${import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000'}/conversations/${conversationId}/messages/stream`,
}
