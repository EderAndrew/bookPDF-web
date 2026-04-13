import { type ReactNode } from 'react'
import { Provider } from 'react-redux'
import { QueryClientProvider } from '@tanstack/react-query'
import { store } from './store'
import queryClient from '@shared/services/queryClient'
import { ErrorBoundary } from '@shared/components/ErrorBoundary'
import { GlobalErrorHandler } from '@shared/components/GlobalErrorHandler'
import { Toaster } from '@shared/components/ui/toaster'

interface ProvidersProps {
  children: ReactNode
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <GlobalErrorHandler>
            {children}
            <Toaster />
          </GlobalErrorHandler>
        </QueryClientProvider>
      </Provider>
    </ErrorBoundary>
  )
}
