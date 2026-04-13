import { useState } from 'react'
import { Button } from '@shared/components/ui/button'
import { Checkbox } from '@shared/components/ui/checkbox'
import { Label } from '@shared/components/ui/label'
import { Popover, PopoverContent, PopoverTrigger } from '@shared/components/ui/popover'
import { LoadingSpinner } from '@shared/components/LoadingSpinner'
import { PlusCircle } from 'lucide-react'
import { useDocuments } from '@features/documents/hooks/useDocuments'
import { useAssignDocuments } from '../hooks/useAssignDocuments'

interface DocumentAssignerProps {
  categoryId: string
  assignedDocumentIds: string[]
}

export function DocumentAssigner({ categoryId, assignedDocumentIds }: DocumentAssignerProps) {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<string[]>([])
  const { data: docs = [] } = useDocuments()
  const { mutate: assign, isPending } = useAssignDocuments()

  const readyDocs = docs.filter((d) => d.status === 'ready' && !assignedDocumentIds.includes(d.id))

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const handleAssign = () => {
    if (selected.length === 0) return
    assign(
      { categoryId, documentIds: selected },
      {
        onSuccess: () => {
          setSelected([])
          setOpen(false)
        },
      },
    )
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm">
          <PlusCircle className="h-4 w-4 mr-1" />
          Assign Documents
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="space-y-3">
          <p className="text-sm font-medium">Select ready documents</p>
          {readyDocs.length === 0 ? (
            <p className="text-sm text-muted-foreground">No unassigned ready documents.</p>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {readyDocs.map((doc) => (
                <div key={doc.id} className="flex items-center gap-2">
                  <Checkbox
                    id={`doc-${doc.id}`}
                    checked={selected.includes(doc.id)}
                    onCheckedChange={() => toggle(doc.id)}
                  />
                  <Label htmlFor={`doc-${doc.id}`} className="text-sm font-normal truncate cursor-pointer">
                    {doc.name}
                  </Label>
                </div>
              ))}
            </div>
          )}
          <Button
            className="w-full"
            size="sm"
            disabled={selected.length === 0 || isPending}
            onClick={handleAssign}
          >
            {isPending && <LoadingSpinner size="sm" className="mr-2" />}
            Assign {selected.length > 0 ? `(${selected.length})` : ''}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
