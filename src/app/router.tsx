import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '@/layouts/AppLayout'
import { AuthLayout } from '@/layouts/AuthLayout'
import { LoginPage } from '@features/auth/pages/LoginPage'
import { RegisterPage } from '@features/auth/pages/RegisterPage'
import { DashboardPage } from '@features/dashboard/pages/DashboardPage'
import { DocumentsPage } from '@features/documents/pages/DocumentsPage'
import { CategoriesPage } from '@features/categories/pages/CategoriesPage'
import { ChatPage } from '@features/chat/pages/ChatPage'
import { UsersPage } from '@features/users/pages/UsersPage'
import { NotFoundPage } from '@shared/components/NotFoundPage'
import { ProtectedRoute } from '@shared/components/ProtectedRoute'
import { AdminRoute } from '@shared/components/AdminRoute'

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
    ],
  },
  {
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: '/', element: <DashboardPage /> },
      { path: '/documents', element: <DocumentsPage /> },
      { path: '/categories', element: <CategoriesPage /> },
      { path: '/chat', element: <ChatPage /> },
      { path: '/chat/:id', element: <ChatPage /> },
      {
        path: '/users',
        element: (
          <AdminRoute>
            <UsersPage />
          </AdminRoute>
        ),
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])
