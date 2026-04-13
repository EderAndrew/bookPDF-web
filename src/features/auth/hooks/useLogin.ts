import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { authApi } from '../services/authApi'
import { setCredentials } from '../store/authSlice'
import { useAppDispatch } from '@/app/store'

export function useLogin() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      console.log('[useLogin] API response:', data)
      dispatch(setCredentials(data))
      navigate('/', { replace: true })
    },
  })
}
