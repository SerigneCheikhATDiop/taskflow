import { createBrowserRouter, Navigate } from 'react-router'
import { TaskDetailPanel } from '../features/tasks/TaskDetailPanel'
import { AboutPage } from '../pages/AboutPage'
import { BoardPage } from '../pages/BoardPage'
import { ErrorPage } from '../pages/ErrorPage'
import { LoginPage } from '../pages/LoginPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { ProjectsPage } from '../pages/ProjectsPage'
import { AppLayout } from './AppLayout'
import { RequireAuth } from './RequireAuth'

export const router = createBrowserRouter([
  // Seule route publique : la page de connexion
  { path: '/login', element: <LoginPage />, errorElement: <ErrorPage /> },
  {
    // Toutes les autres routes passent par RequireAuth
    path: '/',
    element: (
      <RequireAuth>
        <AppLayout />
      </RequireAuth>
    ),
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Navigate to="/projects" replace /> },
      { path: 'projects', element: <ProjectsPage /> },
      {
        path: 'projects/:projectId',
        element: <BoardPage />,
        children: [{ path: 'tasks/:taskId', element: <TaskDetailPanel /> }],
      },
      { path: 'about', element: <AboutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
