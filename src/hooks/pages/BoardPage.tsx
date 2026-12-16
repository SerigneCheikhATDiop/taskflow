import { Outlet, useParams } from "react-router";
// Avant : "../../components/Header"  ->  Après : un seul "../"
import { Header } from "../components/Header";
// Avant : "../../features/tasks/Board"  ->  Après : un seul "../"
import { Board } from "../features/tasks/Board";
// NotFoundPage est dans le même dossier pages : "./" est correct
import { NotFoundPage } from "./NotFoundPage";

export function BoardPage() {
  const { projectId } = useParams()
  const id = Number(projectId)

  if (!Number.isInteger(id) || id <= 0) {
    return <NotFoundPage />
  }

  return (
    <>
      <Header projectName={`Projet ${id}`} />
      <Board projectId={id} />
      <Outlet />
    </>
  )
}