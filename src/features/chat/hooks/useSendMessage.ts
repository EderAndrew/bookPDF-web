import { useState, useCallback } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@shared/services/queryKeys'
import { useStreamResponse, sendMessageFallback } from './useStreamResponse'
import { useToast } from '@shared/hooks/useToast'
import type { Message } from '@shared/types'

interface UseSendMessageOptions {
  conversationId: string
}

export function useSendMessage({ conversationId }: UseSendMessageOptions) {
  const qc = useQueryClient()
  const { stream } = useStreamResponse()
  const { toastError } = useToast()
  const [isStreaming, setIsStreaming] = useState(false)
  const [streamingContent, setStreamingContent] = useState('')

  const send = useCallback(
    async (content: string) => {
      if (!content.trim()) return

      // Optimistically add user message to cache
      const tempUserMsg: Message = {
        id: `temp-${Date.now()}`,
        conversationId,
        role: 'user',
        content,
        createdAt: new Date().toISOString(),
      }

      qc.setQueryData<Message[]>(
        queryKeys.conversations.messages(conversationId),
        (prev) => [...(prev ?? []), tempUserMsg],
      )

      setIsStreaming(true)
      setStreamingContent('')

      try {
        // Attempt streaming first
        await new Promise<void>((resolve, reject) => {
          const timeout = setTimeout(() => {
            reject(new Error('Stream timeout'))
          }, 3000)

          stream(conversationId, content, {
            onToken: (token) => {
              clearTimeout(timeout)
              setStreamingContent((prev) => prev + token)
            },
            onDone: () => {
              clearTimeout(timeout)
              setIsStreaming(false)
              setStreamingContent('')
              resolve()
            },
            onError: (err) => {
              clearTimeout(timeout)
              reject(err)
            },
          })
        })
      } catch {
        // Fall back to REST when streaming fails or times out
        try {
          await sendMessageFallback(conversationId, content)
          qc.invalidateQueries({
            queryKey: queryKeys.conversations.messages(conversationId),
          })
        } catch (err) {
          toastError('Failed to send message.')
          console.error(err)
        }
        setIsStreaming(false)
        setStreamingContent('')
      }

      qc.invalidateQueries({ queryKey: queryKeys.conversations.list() })
    },
    [conversationId, qc, stream, toastError],
  )

  return { send, isStreaming, streamingContent }
}
