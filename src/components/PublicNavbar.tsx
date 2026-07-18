import { Link, useNavigate } from 'react-router-dom'
import { navigationByRole } from '../config/navigation'
import { useAppDispatch, useAppSelector } from '../hooks/useAppDispatch'
import { logout as logoutRequest } from '../services/authService'
import { clearCredentials } from '../store/slices/authSlice'

function PublicNavbar() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { isAuthenticated, role } = useAppSelector((state) => state.auth)
  const featureNavItems = role ? navigationByRole[role] : []

  async function handleLogout() {
    await logoutRequest()
    dispatch(clearCredentials())
    navigate('/auth/login')
  }

  return (
    <header className="bg-brand-primary text-white">
      <nav className="mx-auto flex h-[64px] max-w-7xl items-center justify-between px-6 md:px-10">
        <div className="flex items-center gap-8">
          <Link className="text-2xl font-bold tracking-tight" to="/">
            recam
          </Link>

          {isAuthenticated && (
            <div className="flex items-center gap-6">
              {featureNavItems.map((item) => (
                <Link className="text-sm font-bold" key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-6">
          <Link className="text-sm font-bold" to="/">
            Home
          </Link>
          {isAuthenticated ? (
            <button className="text-sm font-bold" onClick={handleLogout} type="button">
              Logout
            </button>
          ) : (
            <>
              <Link className="text-sm font-bold" to="/auth/register">
                Sign up
              </Link>
              <Link className="text-sm font-bold" to="/auth/login">
                Login
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}

export default PublicNavbar
