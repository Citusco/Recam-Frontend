import { Outlet } from 'react-router-dom'
import PublicNavbar from '../components/PublicNavbar'

function PublicLayout() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      <Outlet />
    </div>
  )
}

export default PublicLayout
