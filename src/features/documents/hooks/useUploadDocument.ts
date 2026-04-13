import { useMutation, useQueryClient } from '@tanstack/react-query'
import { documentsApi } from '../services/documentsApi'
import { queryKeys } from '@shared/services/queryKeys'
import { validatePdfFile } from '@shared/utils/fileValidation'
import { useToast } from '@shared/hooks/useToast'

export function useUploadDocument() {
  const qc = useQueryClient()
  const { toastSuccess, toastError } = useToast()

  return useMutation({
    mutationFn: (file: File) => {
      const result = validatePdfFile(file)
      if (!result.valid) return Promise.reject(new Error(result.error))
      return documentsApi.uploadDocument(file)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.documents.list() })
      toastSuccess('Document uploaded successfully.')
    },
    onError: (err: Error) => {
      toastError(err.message ?? 'Upload failed.')
    },
  })
}
