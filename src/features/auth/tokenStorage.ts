// src/features/auth/tokenStorage.ts
// Rôle : lire, écrire et effacer le jeton (JWT) et l'utilisateur connecté.
// Analogie : le porte-badge de l'application.

import type { User } from '../../api/types'

const TOKEN_KEY = 'taskflow_token'
const USER_KEY = 'taskflow_user'

// Utilisateur connecté : même forme que le type User de l'API
export type AuthUser = User

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

// Lit l'utilisateur enregistré ; renvoie null si absent ou illisible
export function getStoredUser(): AuthUser | null {
  const raw = localStorage.getItem(USER_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as AuthUser
  } catch {
    return null
  }
}

// Enregistre le jeton ET l'utilisateur après une connexion réussie
export function saveSession(token: string, user: AuthUser): void {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

// Efface tout (déconnexion ou session expirée)
export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}