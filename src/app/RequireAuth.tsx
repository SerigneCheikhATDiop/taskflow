// Rôle : bloque l'accès aux pages privées si on n'est pas connecté.
import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../features/auth/useAuth'

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const location = useLocation()

  // Pas connecté : redirection vers /login, en mémorisant la page demandée
  // (pathname + search : on garde aussi les filtres de l'URL)
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname + location.search }}
      />
    )
  }

  return <>{children}</>
}
