import ReactMarkdown from 'react-markdown'
import { cn } from '@shared/utils/cn'
import type { Message } from '@shared/types'

interface MessageBubbleProps {
  message: Message
  isStreamingMessage?: boolean
  streamingContent?: string
}

export function MessageBubble({ message, isStreamingMessage, streamingContent }: MessageBubbleProps) {
  const isUser = message.role === 'user'
  const content = isStreamingMessage ? streamingContent ?? '' : message.content

  return (
    <div className={cn('flex', isUser ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'max-w-[80%] rounded-2xl px-4 py-2.5 text-sm',
          isUser
            ? 'bg-primary text-primary-foreground rounded-br-sm'
            : 'bg-muted text-foreground rounded-bl-sm',
        )}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap">{content}</p>
        ) : (
          <div className="prose prose-sm dark:prose-invert max-w-none">
            <ReactMarkdown>{content}</ReactMarkdown>
            {isStreamingMessage && (
              <span className="inline-block w-1.5 h-4 ml-0.5 bg-current animate-pulse rounded-sm" />
            )}
          </div>
        )}
      </div>
    </div>
  )
}
