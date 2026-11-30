import { Link, useRouteError } from 'react-router'

export function ErrorPage() {
  const error = useRouteError()
  const message = error instanceof Error ? error.message : 'Erreur inconnue'

  return (
    <div className="p-4">
      <h1 className="mb-3 text-2xl font-bold">Une erreur est survenue</h1>
      <p className="mb-3 text-red-600">{message}</p>
      <Link to="/projects" className="text-blue-600 underline">
        Retour aux projets
      </Link>
    </div>
  )
}