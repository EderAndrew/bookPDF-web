import { useParams } from 'react-router-dom'
import { SessionList } from '../components/SessionList'
import { ChatWindow } from '../components/ChatWindow'
import { useConversations } from '../hooks/useConversations'

export function ChatPage() {
  const { id } = useParams<{ id: string }>()
  const { data: conversations = [] } = useConversations()

  const activeConversation = id ? conversations.find((c) => c.id === id) : undefined

  return (
    <div className="flex h-full -m-6 overflow-hidden">
      <SessionList />
      <ChatWindow conversation={activeConversation} conversationId={id} />
    </div>
  )
}
