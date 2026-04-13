import httpClient from '@shared/services/httpClient'
import type { Category, PaginatedResponse } from '@shared/types'

export const categoriesApi = {
  listCategories: () =>
    httpClient.get<PaginatedResponse<Category>>('/categories').then((r) => r.data),

  createCategory: (name: string) =>
    httpClient.post<Category>('/categories', { name }).then((r) => r.data),

  deleteCategory: (id: string) =>
    httpClient.delete<void>(`/categories/${id}`).then((r) => r.data),

  assignDocuments: (categoryId: string, documentIds: string[]) =>
    httpClient
      .post<Category>(`/categories/${categoryId}/documents`, { documentIds })
      .then((r) => r.data),

  removeDocument: (categoryId: string, documentId: string) =>
    httpClient
      .delete<void>(`/categories/${categoryId}/documents/${documentId}`)
      .then((r) => r.data),
}
