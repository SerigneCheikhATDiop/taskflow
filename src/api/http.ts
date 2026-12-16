// src/api/http.ts
// Rôle : point d'entrée unique de tous les appels à l'API.
import { clearToken, getToken } from '../features/auth/tokenStorage'

// URL de l'API, définie dans .env.local (variable VITE_API_URL)
const BASE_URL = import.meta.env.VITE_API_URL

// Erreur personnalisée : porte le code HTTP (401, 404, ...) pour que
// l'interface puisse distinguer "pas connecté" de "serveur arrêté"
export class HttpError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

export async function http<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  // 1. Construire les en-têtes : ceux par défaut + ceux de l'appelant
  const headers = new Headers(options.headers)
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  // 2. Ajouter le jeton s'il existe. C'est cette ligne qui supprime le 401.
  const token = getToken()
  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  // 3. Envoyer la requête (headers placé APRÈS ...options pour ne pas être écrasé)
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  })

  // 4. Gérer les erreurs HTTP
  if (!response.ok) {
    if (response.status === 401) {
      // Jeton absent, invalide ou expiré : on l'efface, puis on prévient
      // l'AuthProvider (écouteur "auth:expired") pour déconnecter l'interface
      clearToken()
      window.dispatchEvent(new Event('auth:expired'))
    }
    throw new HttpError(response.status, `Erreur HTTP ${response.status}`)
  }

  // 5. Réponse sans contenu (ex. 204) : rien à lire
  if (response.status === 204) {
    return undefined as T
  }

  return (await response.json()) as T
}