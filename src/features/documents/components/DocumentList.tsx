import { FileText } from 'lucide-react'
import { Skeleton } from '@shared/components/ui/skeleton'
import { DocumentCard } from './DocumentCard'
import { useDocuments } from '../hooks/useDocuments'

export function DocumentList() {
  const { data: documents, isLoading, isError } = useDocuments()

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-20 w-full rounded-lg" />
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center gap-2 py-16 text-muted-foreground">
        <p>Failed to load documents. Please try again.</p>
      </div>
    )
  }

  if (!documents || documents.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center text-muted-foreground">
        <FileText className="h-12 w-12 opacity-40" />
        <div>
          <p className="font-medium">No documents yet</p>
          <p className="text-sm">Upload a PDF to get started</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {documents.map((doc) => (
        <DocumentCard key={doc.id} document={doc} />
      ))}
    </div>
  )
}
