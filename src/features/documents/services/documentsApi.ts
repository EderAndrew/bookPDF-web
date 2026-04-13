import httpClient from '@shared/services/httpClient'
import type { Document, PaginatedResponse } from '@shared/types'

export const documentsApi = {
  listDocuments: () =>
    httpClient.get<PaginatedResponse<Document>>('/documents').then((r) => r.data),

  uploadDocument: (file: File) => {
    const form = new FormData()
    form.append('file', file)
    return httpClient
      .post<Document>('/documents', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data)
  },

  deleteDocument: (id: string) =>
    httpClient.delete<void>(`/documents/${id}`).then((r) => r.data),
}
