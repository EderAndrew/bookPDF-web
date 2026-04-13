import { useMutation, useQueryClient } from '@tanstack/react-query'
import { categoriesApi } from '../services/categoriesApi'
import { queryKeys } from '@shared/services/queryKeys'
import { useToast } from '@shared/hooks/useToast'

export function useCreateCategory() {
  const qc = useQueryClient()
  const { toastSuccess } = useToast()

  return useMutation({
    mutationFn: categoriesApi.createCategory,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.categories.list() })
      toastSuccess('Category created.')
    },
  })
}
