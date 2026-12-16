import { NavLink, Outlet } from 'react-router'
import { useAuth } from '../features/auth/useAuth'

function linkClass({ isActive }: { isActive: boolean }) {
  return isActive ? 'font-bold underline' : ''
}

export function AppLayout() {
  const { user, logout } = useAuth()

  return (
    <>
      <nav className="flex items-center gap-4 bg-gray-800 p-3 text-white">
        <NavLink to="/projects" className={linkClass}>
          Projets
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          À propos
        </NavLink>
        <div className="ml-auto flex items-center gap-3">
          {user && <span className="text-sm">{user.name}</span>}
          <button
            onClick={logout}
            className="rounded bg-red-600 px-2 py-1 text-sm"
          >
            Déconnexion
          </button>
        </div>
      </nav>
      <Outlet />
    </>
  )
}
