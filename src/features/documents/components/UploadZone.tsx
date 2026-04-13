import { useRef, useState } from 'react'
import { Upload, FileText } from 'lucide-react'
import { Button } from '@shared/components/ui/button'
import { LoadingSpinner } from '@shared/components/LoadingSpinner'
import { cn } from '@shared/utils/cn'
import { validatePdfFile } from '@shared/utils/fileValidation'
import { useUploadDocument } from '../hooks/useUploadDocument'

export function UploadZone() {
  const { mutate: upload, isPending } = useUploadDocument()
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragOver, setDragOver] = useState(false)
  const [clientError, setClientError] = useState<string | null>(null)

  const processFile = (file: File) => {
    setClientError(null)
    const result = validatePdfFile(file)
    if (!result.valid) { setClientError(result.error ?? 'Invalid file.'); return }
    upload(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) processFile(file)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) processFile(file)
    e.target.value = ''
  }

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed p-10 text-center transition-colors',
        dragOver ? 'border-primary bg-primary/5' : 'border-muted-foreground/25',
      )}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
    >
      {isPending ? (
        <>
          <LoadingSpinner />
          <p className="text-sm text-muted-foreground">Uploading…</p>
        </>
      ) : (
        <>
          <div className="rounded-full bg-muted p-4">
            <FileText className="h-8 w-8 text-muted-foreground" />
          </div>
          <div>
            <p className="text-sm font-medium">Drag & drop a PDF here</p>
            <p className="text-xs text-muted-foreground mt-1">or click to browse — max 20 MB</p>
          </div>
          <Button variant="outline" onClick={() => inputRef.current?.click()}>
            <Upload className="h-4 w-4 mr-2" />
            Choose PDF
          </Button>
          {clientError && <p className="text-xs text-destructive">{clientError}</p>}
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={handleFileChange}
          />
        </>
      )}
    </div>
  )
}
