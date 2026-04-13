import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { User, Tenant } from '@shared/types'

type Theme = 'light' | 'dark' | 'system'
type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'error'

interface AuthState {
  token: string | null
  user: User | null
  tenant: Tenant | null
  theme: Theme
  status: AuthStatus
  error: string | null
}

const storedTheme = (localStorage.getItem('theme') as Theme) ?? 'system'
const storedToken = localStorage.getItem('auth_token')

const initialState: AuthState = {
  token: storedToken,
  user: null,
  tenant: null,
  theme: storedTheme,
  status: 'idle',
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<{ token: string; user: User; tenant: Tenant }>) {
      state.token = action.payload.token
      state.user = action.payload.user
      state.tenant = action.payload.tenant
      state.status = 'authenticated'
      state.error = null
      localStorage.setItem('auth_token', action.payload.token)
    },
    clearCredentials(state) {
      state.token = null
      state.user = null
      state.tenant = null
      state.status = 'idle'
      state.error = null
      localStorage.removeItem('auth_token')
    },
    setUser(state, action: PayloadAction<{ user: User; tenant: Tenant }>) {
      state.user = action.payload.user
      state.tenant = action.payload.tenant
      state.status = 'authenticated'
    },
    setTheme(state, action: PayloadAction<Theme>) {
      state.theme = action.payload
    },
    setStatus(state, action: PayloadAction<AuthStatus>) {
      state.status = action.payload
    },
    setError(state, action: PayloadAction<string>) {
      state.error = action.payload
      state.status = 'error'
    },
  },
})

export const { setCredentials, clearCredentials, setUser, setTheme, setStatus, setError } =
  authSlice.actions

export default authSlice.reducer
