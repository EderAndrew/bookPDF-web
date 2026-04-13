import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
import { authApi } from '../services/authApi'
import { setUser, clearCredentials } from '../store/authSlice'
import { useAppDispatch, useAppSelector } from '@/app/store'
import { queryKeys } from '@shared/services/queryKeys'

export function useCurrentUser() {
  const dispatch = useAppDispatch()
  const token = useAppSelector((state) => state.auth.token)

  const query = useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: authApi.getMe,
    enabled: !!token,
    staleTime: 5 * 60 * 1000, // 5 min
    retry: false,
  })

  useEffect(() => {
    if (query.data) {
      dispatch(setUser(query.data))
    }
  }, [query.data, dispatch])

  useEffect(() => {
    if (query.isError) {
      dispatch(clearCredentials())
    }
  }, [query.isError, dispatch])

  return query
}
