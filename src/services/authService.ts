import axiosInstance from './axiosInstance'
import type {
  AuthResponse,
  CurrentUser,
  LoginRequest,
  RegisterAgentRequest,
} from '../types/auth'

export async function login(request: LoginRequest): Promise<AuthResponse> {
  const response = await axiosInstance.post<AuthResponse>('/api/auth/login', request)

  return response.data
}

export async function registerAgent(
  request: RegisterAgentRequest,
): Promise<AuthResponse> {
  const response = await axiosInstance.post<AuthResponse>('/api/auth/register', request)

  return response.data
}

export async function getCurrentUser(): Promise<CurrentUser> {
  const response = await axiosInstance.get<CurrentUser>('/api/auth/me')

  return response.data
}

export async function logout(): Promise<void> {
  await axiosInstance.post('/api/auth/logout')
}
