import { FolderOpen, X, Trash2 } from 'lucide-react'
import { Button } from '@shared/components/ui/button'
import { Card, CardContent } from '@shared/components/ui/card'
import { Badge } from '@shared/components/ui/badge'
import { Skeleton } from '@shared/components/ui/skeleton'
import { LoadingSpinner } from '@shared/components/LoadingSpinner'
import { DocumentAssigner } from './DocumentAssigner'
import { useCategories } from '../hooks/useCategories'
import { useRemoveDocumentFromCategory } from '../hooks/useRemoveDocumentFromCategory'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { categoriesApi } from '../services/categoriesApi'
import { queryKeys } from '@shared/services/queryKeys'
import { useToast } from '@shared/hooks/useToast'
import { useDocuments } from '@features/documents/hooks/useDocuments'

export function CategoryList() {
  const { data: categories, isLoading } = useCategories()
  const { data: docs = [] } = useDocuments()
  const { mutate: removeDoc } = useRemoveDocumentFromCategory()
  const qc = useQueryClient()
  const { toastSuccess } = useToast()

  const deleteCategory = useMutation({
    mutationFn: categoriesApi.deleteCategory,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.categories.list() })
      toastSuccess('Category deleted.')
    },
  })

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2].map((i) => <Skeleton key={i} className="h-24 w-full rounded-lg" />)}
      </div>
    )
  }

  if (!categories || categories.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center text-muted-foreground">
        <FolderOpen className="h-12 w-12 opacity-40" />
        <div>
          <p className="font-medium">No categories yet</p>
          <p className="text-sm">Create a category to organize your documents</p>
        </div>
      </div>
    )
  }

  const getDocName = (id: string) => docs.find((d) => d.id === id)?.name ?? id

  return (
    <div className="space-y-3">
      {categories.map((category) => (
        <Card key={category.id}>
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center gap-2">
              <p className="font-medium flex-1">{category.name}</p>
              <DocumentAssigner
                categoryId={category.id}
                assignedDocumentIds={category.documentIds}
              />
              <Button
                variant="ghost"
                size="icon"
                className="text-destructive hover:text-destructive"
                disabled={deleteCategory.isPending}
                onClick={() => deleteCategory.mutate(category.id)}
                aria-label="Delete category"
              >
                {deleteCategory.isPending ? <LoadingSpinner size="sm" /> : <Trash2 className="h-4 w-4" />}
              </Button>
            </div>

            {category.documentIds.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {category.documentIds.map((docId) => (
                  <Badge key={docId} variant="secondary" className="gap-1 text-xs">
                    {getDocName(docId)}
                    <button
                      className="ml-0.5 hover:text-destructive"
                      onClick={() =>
                        removeDoc({ categoryId: category.id, documentId: docId })
                      }
                      aria-label={`Remove ${getDocName(docId)}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}

            {category.documentIds.length === 0 && (
              <p className="text-sm text-muted-foreground">No documents assigned</p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
