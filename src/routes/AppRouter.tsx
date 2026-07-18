import { Navigate, Route, Routes } from 'react-router-dom'
import PublicLayout from '../layouts/PublicLayout'
import AdminPage from '../pages/AdminPage'
import AgentPage from '../pages/AgentPage'
import LoginPage from '../pages/LoginPage'
import NotFoundPage from '../pages/NotFoundPage'
import RootRoute from './RootRoute'
import RegisterAgentPage from '../pages/RegisterAgentPage'
import RoleRoute from './RoleRoute'

function AppRouter() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<RootRoute />} />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/register" element={<RegisterAgentPage />} />
        <Route
          path="/agent"
          element={
            <RoleRoute allowedRoles={['Agent']}>
              <AgentPage />
            </RoleRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <RoleRoute allowedRoles={['Admin']}>
              <AdminPage />
            </RoleRoute>
          }
        />
      </Route>
      <Route path="/login" element={<Navigate replace to="/auth/login" />} />
      <Route path="/register" element={<Navigate replace to="/auth/register" />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default AppRouter
