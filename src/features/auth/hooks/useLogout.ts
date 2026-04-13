import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { authApi } from '../services/authApi'
import { clearCredentials } from '../store/authSlice'
import { useAppDispatch } from '@/app/store'
import queryClient from '@shared/services/queryClient'

export function useLogout() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: authApi.logout,
    onSettled: () => {
      dispatch(clearCredentials())
      queryClient.clear()
      navigate('/login', { replace: true })
    },
  })
}
