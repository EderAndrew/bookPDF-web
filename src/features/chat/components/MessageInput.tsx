import { useState, useRef } from 'react'
import { Button } from '@shared/components/ui/button'
import { Textarea } from '@shared/components/ui/textarea'
import { LoadingSpinner } from '@shared/components/LoadingSpinner'
import { Send } from 'lucide-react'

interface MessageInputProps {
  onSend: (content: string) => void
  isStreaming: boolean
}

export function MessageInput({ onSend, isStreaming }: MessageInputProps) {
  const [value, setValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSend = () => {
    const trimmed = value.trim()
    if (!trimmed || isStreaming) return
    onSend(trimmed)
    setValue('')
    textareaRef.current?.focus()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex items-end gap-2 border-t p-3">
      <Textarea
        ref={textareaRef}
        placeholder="Ask a question… (Enter to send, Shift+Enter for new line)"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={1}
        className="resize-none min-h-[40px] max-h-40"
        disabled={isStreaming}
      />
      <Button
        size="icon"
        onClick={handleSend}
        disabled={!value.trim() || isStreaming}
        aria-label="Send message"
      >
        {isStreaming ? <LoadingSpinner size="sm" /> : <Send className="h-4 w-4" />}
      </Button>
    </div>
  )
}
