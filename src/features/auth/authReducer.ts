// src/features/auth/authReducer.ts
// Rôle : décrit comment l'état de connexion change (connecté / déconnecté).
import type { AuthUser } from './tokenStorage'

export type AuthState = {
  user: AuthUser | null
}

export type AuthAction =
  | { type: 'LOGIN'; user: AuthUser } // connexion réussie
  | { type: 'LOGOUT' } // déconnexion ou session expirée

export function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN':
      return { user: action.user }
    case 'LOGOUT':
      return { user: null }
    default:
      return state
  }
}