import { useState } from 'react'
import { Button } from '@shared/components/ui/button'
import { Label } from '@shared/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@shared/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@shared/components/ui/select'
import { LoadingSpinner } from '@shared/components/LoadingSpinner'
import { Plus } from 'lucide-react'
import { useCategories } from '@features/categories/hooks/useCategories'
import { useDocuments } from '@features/documents/hooks/useDocuments'
import { useCreateConversation } from '../hooks/useCreateConversation'
import type { ConversationScopeType } from '@shared/types'

export function ScopeSelectorDialog() {
  const [open, setOpen] = useState(false)
  const [scopeType, setScopeType] = useState<ConversationScopeType>('all')
  const [scopeId, setScopeId] = useState<string>('')

  const { data: categories = [] } = useCategories()
  const { data: docs = [] } = useDocuments()
  const { mutate: createConversation, isPending } = useCreateConversation()

  const readyDocs = docs.filter((d) => d.status === 'ready')

  const handleStart = () => {
    createConversation(
      {
        scopeType,
        scopeId: scopeType === 'all' ? null : scopeId || null,
      },
      { onSuccess: () => setOpen(false) },
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full">
          <Plus className="h-4 w-4 mr-2" />
          New Chat
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Start a new chat</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-1">
            <Label>Scope</Label>
            <Select value={scopeType} onValueChange={(v) => { setScopeType(v as ConversationScopeType); setScopeId('') }}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All documents</SelectItem>
                <SelectItem value="category">By category</SelectItem>
                <SelectItem value="document">Specific document</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {scopeType === 'category' && (
            <div className="space-y-1">
              <Label>Category</Label>
              <Select value={scopeId} onValueChange={setScopeId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {scopeType === 'document' && (
            <div className="space-y-1">
              <Label>Document</Label>
              <Select value={scopeId} onValueChange={setScopeId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a document" />
                </SelectTrigger>
                <SelectContent>
                  {readyDocs.map((d) => (
                    <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button
            onClick={handleStart}
            disabled={isPending || (scopeType !== 'all' && !scopeId)}
          >
            {isPending && <LoadingSpinner size="sm" className="mr-2" />}
            Start Chat
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
