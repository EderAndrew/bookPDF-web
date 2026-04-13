import { UploadZone } from '../components/UploadZone'
import { DocumentList } from '../components/DocumentList'

export function DocumentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Documents</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Upload PDF documents to power your AI chatbot
        </p>
      </div>

      <UploadZone />
      <DocumentList />
    </div>
  )
}
