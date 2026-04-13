import { NavLink } from 'react-router-dom'
import { MessageSquare } from 'lucide-react'
import { ScrollArea } from '@shared/components/ui/scroll-area'
import { Badge } from '@shared/components/ui/badge'
import { Skeleton } from '@shared/components/ui/skeleton'
import { cn } from '@shared/utils/cn'
import { formatDate } from '@shared/utils/formatDate'
import { ScopeSelectorDialog } from './ScopeSelectorDialog'
import { useConversations } from '../hooks/useConversations'

export function SessionList() {
  const { data: conversations, isLoading } = useConversations()

  return (
    <div className="flex flex-col h-full border-r w-64 shrink-0">
      <div className="p-3 border-b">
        <ScopeSelectorDialog />
      </div>

      <ScrollArea className="flex-1">
        {isLoading && (
          <div className="p-3 space-y-2">
            {[1, 2, 3].map((i) => <Skeleton key={i} className="h-14 rounded-lg" />)}
          </div>
        )}

        {!isLoading && (!conversations || conversations.length === 0) && (
          <div className="flex flex-col items-center gap-3 p-6 text-center text-muted-foreground">
            <MessageSquare className="h-8 w-8 opacity-40" />
            <p className="text-sm">No conversations yet. Start a new chat!</p>
          </div>
        )}

        <div className="p-2 space-y-1">
          {conversations?.map((conv) => (
            <NavLink
              key={conv.id}
              to={`/chat/${conv.id}`}
              className={({ isActive }) =>
                cn(
                  'block rounded-lg p-2.5 text-sm transition-colors hover:bg-muted',
                  isActive && 'bg-muted',
                )
              }
            >
              <p className="font-medium truncate">{conv.title}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <Badge variant="outline" className="text-[10px] px-1 py-0">
                  {conv.scopeType}
                </Badge>
                <span className="text-xs text-muted-foreground">{formatDate(conv.updatedAt)}</span>
              </div>
            </NavLink>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
