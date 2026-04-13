import { toast } from '@shared/components/ui/use-toast'

export function useToast() {
  const toastSuccess = (message: string) => {
    toast({ title: 'Success', description: message, variant: 'success' } as Parameters<typeof toast>[0])
  }

  const toastError = (message: string) => {
    toast({ title: 'Error', description: message, variant: 'destructive' })
  }

  const toastInfo = (message: string) => {
    toast({ title: 'Info', description: message })
  }

  return { toastSuccess, toastError, toastInfo }
}
