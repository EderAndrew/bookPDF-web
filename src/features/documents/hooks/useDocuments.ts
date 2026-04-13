import { useQuery } from '@tanstack/react-query'
import { documentsApi } from '../services/documentsApi'
import { queryKeys } from '@shared/services/queryKeys'
import type { Document } from '@shared/types'

function isProcessing(docs: Document[]): boolean {
  return docs.some((d) => d.status === 'pending' || d.status === 'processing')
}

export function useDocuments() {
  return useQuery({
    queryKey: queryKeys.documents.list(),
    queryFn: async () => {
      const response = await documentsApi.listDocuments()
      return response.data
    },
    refetchInterval: (query) => {
      const docs = query.state.data
      if (!docs) return false
      return isProcessing(docs) ? 3000 : false
    },
  })
}
