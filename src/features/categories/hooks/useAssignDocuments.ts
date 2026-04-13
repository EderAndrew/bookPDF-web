import { useMutation, useQueryClient } from '@tanstack/react-query'
import { categoriesApi } from '../services/categoriesApi'
import { queryKeys } from '@shared/services/queryKeys'
import { useToast } from '@shared/hooks/useToast'

export function useAssignDocuments() {
  const qc = useQueryClient()
  const { toastSuccess } = useToast()

  return useMutation({
    mutationFn: ({ categoryId, documentIds }: { categoryId: string; documentIds: string[] }) =>
      categoriesApi.assignDocuments(categoryId, documentIds),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.categories.list() })
      qc.invalidateQueries({ queryKey: queryKeys.documents.list() })
      toastSuccess('Documents assigned.')
    },
  })
}
