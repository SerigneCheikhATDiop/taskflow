import { Link, useParams } from 'react-router'
import { PriorityBadge } from '../../components/PriorityBadge'
import { useTaskDetail } from '../../hooks/useTaskDetail'

function TaskDetail({ id }: { id: number }) {
  const { task, comments, loading, error } = useTaskDetail(id)

  if (loading) {
    return <p className="m-4">Chargement…</p>
  }

  if (error) {
    return <p className="m-4 text-red-600">{error}</p>
  }

  if (task === null) {
    return <p className="m-4 text-red-600">Tâche introuvable</p>
  }

  return (
    <aside className="m-4 rounded-lg bg-white dark:bg-gray-800 p-4 shadow">
      <h2 className="text-xl font-bold">{task.title}</h2>
      <p className="mt-1 text-gray-600 dark:text-gray-300">{task.description}</p>
      <div className="mt-2 flex items-center gap-3">
        <PriorityBadge priority={task.priority} />
        <span className="text-sm">
          {task.dueDate !== null
            ? `Échéance : ${new Date(task.dueDate).toLocaleDateString('fr-FR')}`
            : 'Aucune échéance'}
        </span>
      </div>

      <h3 className="mt-4 font-semibold">Commentaires ({comments.length})</h3>
      {comments.length === 0 ? (
        <p className="text-gray-500">Aucun commentaire</p>
      ) : (
        <ul className="mt-2 space-y-2">
          {comments.map((comment) => (
            <li key={comment.id} className="rounded bg-gray-100 dark:bg-gray-700 p-2">
              <p className="text-sm font-medium">
                {comment.user.name} ·{' '}
                {new Date(comment.createdAt).toLocaleDateString('fr-FR')}
              </p>
              <p>{comment.body}</p>
            </li>
          ))}
        </ul>
      )}

      <Link to=".." className="mt-4 inline-block text-blue-600 underline">
        Fermer
      </Link>
    </aside>
  )
}

export function TaskDetailPanel() {
  const { taskId } = useParams()
  const id = Number(taskId)

  if (!Number.isInteger(id) || id <= 0) {
    return <p className="mx-4 mt-4 text-red-600">Tâche introuvable</p>
  }

  return <TaskDetail id={id} />
}