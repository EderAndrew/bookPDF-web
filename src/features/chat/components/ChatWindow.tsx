import { MessageSquare } from 'lucide-react'
import { Badge } from '@shared/components/ui/badge'
import { MessageList } from './MessageList'
import { MessageInput } from './MessageInput'
import { useMessages } from '../hooks/useMessages'
import { useSendMessage } from '../hooks/useSendMessage'
import type { Conversation } from '@shared/types'

interface ChatWindowProps {
  conversation: Conversation | undefined
  conversationId: string | undefined
}

export function ChatWindow({ conversation, conversationId }: ChatWindowProps) {
  const { data: messages = [], isLoading } = useMessages(conversationId)
  const { send, isStreaming, streamingContent } = useSendMessage({
    conversationId: conversationId ?? '',
  })

  if (!conversationId || !conversation) {
    return (
      <div className="flex flex-1 items-center justify-center text-muted-foreground">
        <div className="text-center space-y-3">
          <MessageSquare className="h-12 w-12 opacity-30 mx-auto" />
          <p className="text-lg font-medium">Select or start a conversation</p>
          <p className="text-sm">Choose a chat from the left or create a new one</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2 border-b px-4 py-3">
        <p className="font-semibold truncate flex-1">{conversation.title}</p>
        <Badge variant="outline" className="text-xs shrink-0">
          {conversation.scopeType}
        </Badge>
      </div>

      {/* Messages */}
      <MessageList
        messages={messages}
        isLoading={isLoading}
        isStreaming={isStreaming}
        streamingContent={streamingContent}
      />

      {/* Input */}
      <MessageInput onSend={send} isStreaming={isStreaming} />
    </div>
  )
}
