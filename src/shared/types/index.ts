export type UserRole = 'admin' | 'member'

export type DocumentStatus = 'pending' | 'processing' | 'ready' | 'failed'

export type MessageRole = 'user' | 'assistant'

export interface ApiError {
  status: number
  code: string
  message: string
  details?: unknown
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
}

export interface Tenant {
  id: string
  name: string
  createdAt: string
}

export interface User {
  id: string
  tenantId: string
  email: string
  name: string
  role: UserRole
  createdAt: string
}

export interface Document {
  id: string
  tenantId: string
  name: string
  sizeBytes: number
  status: DocumentStatus
  uploadedAt: string
  processedAt: string | null
  categoryIds: string[]
}

export interface Category {
  id: string
  tenantId: string
  name: string
  documentIds: string[]
  createdAt: string
}

export type ConversationScopeType = 'category' | 'document' | 'all'

export interface Conversation {
  id: string
  tenantId: string
  userId: string
  title: string
  scopeType: ConversationScopeType
  scopeId: string | null
  createdAt: string
  updatedAt: string
  messageCount: number
}

export interface Message {
  id: string
  conversationId: string
  role: MessageRole
  content: string
  createdAt: string
  isStreaming?: boolean
}

export interface DashboardStats {
  totalDocuments: number
  totalConversations: number
  aiUsage: {
    questionsAsked: number
    tokensConsumed: number | null
  }
  updatedAt: string
}

export interface AuthResponse {
  token: string
  user: User
  tenant: Tenant
}
