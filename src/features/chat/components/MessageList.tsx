import { useEffect, useRef } from 'react'
import { ScrollArea } from '@shared/components/ui/scroll-area'
import { Skeleton } from '@shared/components/ui/skeleton'
import { MessageBubble } from './MessageBubble'
import type { Message } from '@shared/types'

interface MessageListProps {
  messages: Message[]
  isLoading: boolean
  isStreaming: boolean
  streamingContent: string
}

export function MessageList({ messages, isLoading, isStreaming, streamingContent }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, streamingContent])

  if (isLoading) {
    return (
      <div className="flex-1 p-4 space-y-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className={cn('h-12 rounded-2xl', i % 2 === 0 ? 'w-3/4 ml-auto' : 'w-2/3')} />
        ))}
      </div>
    )
  }

  return (
    <ScrollArea className="flex-1">
      <div className="flex flex-col gap-3 p-4">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {isStreaming && (
          <MessageBubble
            message={{ id: 'streaming', conversationId: '', role: 'assistant', content: '', createdAt: '' }}
            isStreamingMessage
            streamingContent={streamingContent}
          />
        )}
        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}
