import { Trash2 } from 'lucide-react'
import { Button } from '@shared/components/ui/button'
import { Card, CardContent } from '@shared/components/ui/card'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@shared/components/ui/alert-dialog'
import { StatusBadge } from './StatusBadge'
import { formatDate } from '@shared/utils/formatDate'
import type { Document } from '@shared/types'
import { useDeleteDocument } from '../hooks/useDeleteDocument'
import { LoadingSpinner } from '@shared/components/LoadingSpinner'

interface DocumentCardProps {
  document: Document
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

export function DocumentCard({ document }: DocumentCardProps) {
  const { mutate: deleteDoc, isPending } = useDeleteDocument()

  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-4">
        <div className="flex-1 min-w-0">
          <p className="font-medium truncate">{document.name}</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {formatBytes(document.sizeBytes)} · Uploaded {formatDate(document.uploadedAt)}
          </p>
        </div>

        <StatusBadge status={document.status} />

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="icon" disabled={isPending} aria-label="Delete document">
              {isPending ? <LoadingSpinner size="sm" /> : <Trash2 className="h-4 w-4 text-destructive" />}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete document?</AlertDialogTitle>
              <AlertDialogDescription>
                &ldquo;{document.name}&rdquo; will be permanently deleted along with its embeddings.
                This cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                onClick={() => deleteDoc(document.id)}
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardContent>
    </Card>
  )
}
