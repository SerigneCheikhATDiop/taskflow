import { Outlet, useParams } from "react-router";
// Avant : "../../components/Header"  ->  Après : un seul "../"
import { Header } from "../components/Header";
// Avant : "../../features/tasks/Board"  ->  Après : un seul "../"
import { Board } from "../features/tasks/Board";
// NotFoundPage est dans le même dossier pages : "./" est correct
import { useMemberships } from "../hooks/useMemberships";
import { NotFoundPage } from "./NotFoundPage";

export function BoardPage() {
  const { projectId } = useParams()
  const id = Number(projectId)
  const { memberships, loading, error, reload } = useMemberships()

  if (!Number.isInteger(id) || id <= 0) {
    return <NotFoundPage />
  }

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

  // Projet inexistant, ou l'utilisateur n'en est pas membre
  const membership = memberships.find((m) => m.projectId === id)
  if (!membership) {
    return <NotFoundPage />
  }

  return (
    <>
      <Header projectName={membership.project.name} />
      <Board key={id} projectId={id} canDelete={membership.role === 'OWNER'} />
      <Outlet />
    </>
  )
}
