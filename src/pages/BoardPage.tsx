import { Outlet, useParams } from 'react-router'
import { Header } from '../components/Header'
import { Board } from '../features/tasks/Board'
import { NotFoundPage } from './NotFoundPage'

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