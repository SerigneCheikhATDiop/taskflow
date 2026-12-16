// Rôle : raccourci pour utiliser la connexion dans n'importe quel composant.
import { use } from 'react'
import { AuthContext } from './AuthContext'

export function useAuth() {
  // React 19 : use(Ctx) remplace useContext(Ctx)
  const context = use(AuthContext)
  if (!context) {
    throw new Error("useAuth doit être utilisé à l'intérieur de <AuthProvider>")
  }
  return context
}
