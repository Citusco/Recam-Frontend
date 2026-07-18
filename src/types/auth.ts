export type LoginRequest = {
  email: string
  password: string
}

export type RegisterAgentRequest = {
  email: string
  password: string
  agentFirstName: string
  agentLastName: string
  avatarUrl?: string
}

export type AuthResponse = {
  expiration: string
  role: 'Admin' | 'Agent'
}

export type CurrentUser = {
  id: string
  email: string
  role: AuthResponse['role']
}

export type ProblemDetails = {
  status: number
  title: string
  detail?: string
}
