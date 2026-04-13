import { useCallback, useRef } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@shared/services/queryKeys'
import { chatApi } from '../services/chatApi'
import type { Message } from '@shared/types'
import { useAppSelector } from '@/app/store'

interface UseStreamResponseOptions {
  conversationId: string
  onToken: (token: string) => void
  onDone: () => void
  onError: (err: Error) => void
}

export function useStreamResponse() {
  const qc = useQueryClient()
  const token = useAppSelector((state) => state.auth.token)
  const eventSourceRef = useRef<EventSource | null>(null)

  const stream = useCallback(
    (conversationId: string, content: string, callbacks: Omit<UseStreamResponseOptions, 'conversationId'>) => {
      const url = chatApi.getStreamUrl(conversationId)
      const urlWithAuth = `${url}?content=${encodeURIComponent(content)}&token=${token ?? ''}`

      const es = new EventSource(urlWithAuth)
      eventSourceRef.current = es

      es.onmessage = (event: MessageEvent) => {
        try {
          const data = JSON.parse(event.data as string) as { type: string; content?: string; messageId?: string }
          if (data.type === 'token' && data.content) {
            callbacks.onToken(data.content)
          } else if (data.type === 'done') {
            es.close()
            qc.invalidateQueries({
              queryKey: queryKeys.conversations.messages(conversationId),
            })
            callbacks.onDone()
          }
        } catch {
          // non-JSON event; ignore
        }
      }

      es.onerror = () => {
        es.close()
        callbacks.onError(new Error('Streaming connection failed.'))
      }
    },
    [qc, token],
  )

  const abort = useCallback(() => {
    eventSourceRef.current?.close()
    eventSourceRef.current = null
  }, [])

  return { stream, abort }
}

export async function sendMessageFallback(
  conversationId: string,
  content: string,
): Promise<{ userMessage: Message; assistantMessage: Message }> {
  return chatApi.sendMessage(conversationId, content)
}
