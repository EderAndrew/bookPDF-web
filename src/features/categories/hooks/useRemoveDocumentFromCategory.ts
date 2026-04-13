import { useMutation, useQueryClient } from '@tanstack/react-query'
import { categoriesApi } from '../services/categoriesApi'
import { queryKeys } from '@shared/services/queryKeys'
import { useToast } from '@shared/hooks/useToast'

export function useRemoveDocumentFromCategory() {
  const qc = useQueryClient()
  const { toastSuccess } = useToast()

  return useMutation({
    mutationFn: ({ categoryId, documentId }: { categoryId: string; documentId: string }) =>
      categoriesApi.removeDocument(categoryId, documentId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.categories.list() })
      toastSuccess('Document removed from category.')
    },
  })
}
