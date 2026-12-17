// Rôle : formulaire de connexion.
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Navigate, useLocation } from 'react-router'
import { HttpError } from '../api/http'
import { useAuth } from '../features/auth/useAuth'

// Page demandée avant la redirection vers /login (sinon /projects).
// location.state n'a pas de type connu : on le vérifie avant de l'utiliser.
function getRedirectPath(state: unknown): string {
  if (
    typeof state === 'object' &&
    state !== null &&
    'from' in state &&
    typeof state.from === 'string'
  ) {
    return state.from
  }
  return '/projects'
}

export function LoginPage() {
  const { user, login } = useAuth()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const from = getRedirectPath(location.state)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault() // empêche le rechargement de la page
    setError(null)
    setLoading(true)
    try {
      await login(email, password)
      // Pas de navigate() ici : dès que l'état change, le <Navigate> ci-dessous redirige
    } catch (err) {
      // json-server-auth répond 400 si email ou mot de passe incorrect
      if (err instanceof HttpError && err.status === 400) {
        setError('Email ou mot de passe incorrect.')
      } else {
        setError("Connexion impossible. Vérifiez que l'API est lancée.")
      }
    } finally {
      setLoading(false)
    }
  }

  // Déjà connecté : inutile de rester sur /login
  if (user) {
    return <Navigate to={from} replace />
  }

  return (
    <main className="mx-auto mt-16 max-w-sm rounded-lg bg-white dark:bg-gray-800 p-6 shadow">
      <h1 className="mb-4 text-2xl font-bold">Connexion</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded border px-2 py-1"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium">
            Mot de passe
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded border px-2 py-1"
          />
        </div>
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="rounded bg-blue-600 px-3 py-1 text-white disabled:opacity-50"
        >
          {loading ? 'Connexion…' : 'Se connecter'}
        </button>
      </form>
    </main>
  )
}
