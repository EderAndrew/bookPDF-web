import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/store'
import { setTheme } from '@features/auth/store/authSlice'

type Theme = 'light' | 'dark' | 'system'

export function useTheme() {
  const dispatch = useAppDispatch()
  const theme = useAppSelector((state) => state.auth.theme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('dark')

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    if (theme === 'dark' || (theme === 'system' && prefersDark)) {
      root.classList.add('dark')
    }

    localStorage.setItem('theme', theme)
  }, [theme])

  const changeTheme = (newTheme: Theme) => {
    dispatch(setTheme(newTheme))
  }

  return { theme, changeTheme }
}
