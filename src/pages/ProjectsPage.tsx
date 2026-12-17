import { Link } from 'react-router'
import { useMemberships } from '../hooks/useMemberships'

export function ProjectsPage() {
  const { memberships, loading, error, reload } = useMemberships()

  if (loading) return <p className="p-4">Chargement…</p>

  if (error) {
    return (
      <div className="p-4">
        <p className="text-red-600">{error}</p>
        <button onClick={reload} className="mt-2 rounded bg-blue-600 px-3 py-1 text-white">
          Réessayer
        </button>
      </div>
    )
  }

  return (
    <div className="p-4">
      <h1 className="mb-3 text-2xl font-bold">Mes projets</h1>
      {memberships.length === 0 ? (
        <p className="text-gray-500">Aucun projet</p>
      ) : (
        <ul className="space-y-2">
          {memberships.map(({ id, role, project }) => (
            <li key={id}>
              <Link to={`/projects/${project.id}`} className="text-blue-600 underline">
                {project.name}
              </Link>
              <span className="ml-2 text-sm text-gray-500">{role}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
