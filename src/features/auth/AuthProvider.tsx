// Rôle : fournit l'utilisateur connecté, login() et logout() à toute l'application.
import { useCallback, useEffect, useMemo, useReducer } from 'react'
import type { ReactNode } from 'react'
import { login as loginRequest } from '../../api/authApi'
import { AuthContext } from './AuthContext'
import { authReducer } from './authReducer'
import { clearToken, getStoredUser, getToken, saveSession } from './tokenStorage'

export function AuthProvider({ children }: { children: ReactNode }) {
  // État initial : si un jeton ET un utilisateur sont déjà stockés, on reste connecté (F5)
  const [state, dispatch] = useReducer(authReducer, null, () => ({
    user: getToken() ? getStoredUser() : null,
  }))

  // Connexion : appelle l'API, range le badge, met à jour l'état
  const login = useCallback(async (email: string, password: string) => {
    const data = await loginRequest(email, password)
    saveSession(data.accessToken, data.user)
    dispatch({ type: 'LOGIN', user: data.user })
  }, [])

  // Déconnexion : efface le badge et l'état
  const logout = useCallback(() => {
    clearToken()
    dispatch({ type: 'LOGOUT' })
  }, [])

  // Si http.ts reçoit un 401, il envoie "auth:expired" : on déconnecte proprement
  useEffect(() => {
    const onExpired = () => dispatch({ type: 'LOGOUT' })
    window.addEventListener('auth:expired', onExpired)
    return () => window.removeEventListener('auth:expired', onExpired)
  }, [])

  const value = useMemo(
    () => ({ user: state.user, login, logout }),
    [state.user, login, logout],
  )

  // React 19 : <AuthContext value=...> remplace <AuthContext.Provider value=...>
  return <AuthContext value={value}>{children}</AuthContext>
}
