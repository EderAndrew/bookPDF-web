import { useMutation, useQueryClient } from '@tanstack/react-query'
import { documentsApi } from '../services/documentsApi'
import { queryKeys } from '@shared/services/queryKeys'
import { useToast } from '@shared/hooks/useToast'

export function useDeleteDocument() {
  const qc = useQueryClient()
  const { toastSuccess } = useToast()

  return useMutation({
    mutationFn: documentsApi.deleteDocument,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.documents.list() })
      qc.invalidateQueries({ queryKey: queryKeys.categories.list() })
      toastSuccess('Document deleted.')
    },
  })
}
