import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { AuthResponse, CurrentUser } from '../../types/auth'

type AuthState = {
  userId: string | null
  email: string | null
  expiration: string | null
  role: AuthResponse['role'] | null
  isAuthenticated: boolean
}

const initialState: AuthState = {
  userId: null,
  email: null,
  expiration: null,
  role: null,
  isAuthenticated: false,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<AuthResponse>) => {
      state.expiration = action.payload.expiration
      state.role = action.payload.role
      state.isAuthenticated = true
    },
    setCurrentUser: (state, action: PayloadAction<CurrentUser>) => {
      state.userId = action.payload.id
      state.email = action.payload.email
      state.role = action.payload.role
      state.isAuthenticated = true
    },
    clearCredentials: (state) => {
      state.userId = null
      state.email = null
      state.expiration = null
      state.role = null
      state.isAuthenticated = false
    },
  },
})

export const { clearCredentials, setCredentials, setCurrentUser } = authSlice.actions
export default authSlice.reducer
