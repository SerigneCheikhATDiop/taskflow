import { Link } from 'react-router'

export function ProjectsPage() {
  return (
    <div className="p-4">
      <h1 className="mb-3 text-2xl font-bold">Mes projets</h1>
      <ul className="space-y-2">
        <li>
          <Link to="/projects/1" className="text-blue-600 underline">
            Projet 1
          </Link>
        </li>
        <li>
          <Link to="/projects/2" className="text-blue-600 underline">
            Projet 2
          </Link>
        </li>
      </ul>
    </div>
  )
}