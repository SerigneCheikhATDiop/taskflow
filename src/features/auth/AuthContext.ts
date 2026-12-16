// Rôle : le "canal" par lequel toute l'application accède à la connexion.
import { createContext } from 'react'
import type { AuthUser } from './tokenStorage'

export type AuthContextValue = {
  user: AuthUser | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

// null = on est en dehors du AuthProvider (erreur détectée dans useAuth)
export const AuthContext = createContext<AuthContextValue | null>(null)
