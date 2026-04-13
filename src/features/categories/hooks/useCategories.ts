import { useQuery } from '@tanstack/react-query'
import { categoriesApi } from '../services/categoriesApi'
import { queryKeys } from '@shared/services/queryKeys'

export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories.list(),
    queryFn: async () => {
      const response = await categoriesApi.listCategories()
      return response.data
    },
  })
}
