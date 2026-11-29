import { NavLink, Outlet } from 'react-router'

function linkClass({ isActive }: { isActive: boolean }) {
  return isActive ? 'font-bold underline' : ''
}

export function AppLayout() {
  return (
    <>
      <nav className="flex gap-4 bg-gray-800 p-3 text-white">
        <NavLink to="/projects" className={linkClass}>
          Projets
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          À propos
        </NavLink>
      </nav>
      <Outlet />
    </>
  )
}