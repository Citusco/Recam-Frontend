import type { AuthResponse } from '../types/auth'

export type NavItem = {
  label: string
  to: string
}

export const navigationByRole: Record<AuthResponse['role'], NavItem[]> = {
  Admin: [
    { label: 'Orders', to: '/admin/orders' },
    { label: 'Agents', to: '/admin/agents' },
  ],
  Agent: [
    { label: 'Cases', to: '/agent/cases' },
    { label: 'Selections', to: '/agent/selections' },
  ],
}