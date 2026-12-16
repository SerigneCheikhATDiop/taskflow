import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <div className="p-4">
      <h1 className="mb-3 text-2xl font-bold">Page introuvable</h1>
      <Link to="/projects" className="text-blue-600 underline">
        Retour aux projets
      </Link>
    </div>
  )
}