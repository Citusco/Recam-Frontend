import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAppSelector } from '../hooks/useAppDispatch'
import type { AuthResponse } from '../types/auth'

type RoleRouteProps = {
  allowedRoles: AuthResponse['role'][]
  children: ReactNode
}

function RoleRoute({ allowedRoles, children }: RoleRouteProps) {
  const { isAuthenticated, role } = useAppSelector((state) => state.auth)

  if (!isAuthenticated || !role) {
    return <Navigate replace to="/auth/login" />
  }

  if (!allowedRoles.includes(role)) {
    return <Navigate replace to="/" />
  }

  return children
}

export default RoleRoute
