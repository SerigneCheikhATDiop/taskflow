import { Link } from 'react-router'
import type { Task, TaskStatus } from '../../api/types'
import { PriorityBadge } from '../../components/PriorityBadge'

interface TaskCardProps {
  task: Task
  compact?: boolean
  canDelete: boolean
  onChangeStatus: (id: number, status: TaskStatus) => void
  onDelete: (id: number) => void
}

export function TaskCard({
  task,
  compact = false,
  canDelete,
  onChangeStatus,
  onDelete,
}: TaskCardProps) {
  const today = new Date().toISOString().slice(0, 10)
  const isLate = task.dueDate !== null && task.dueDate < today && task.status !== 'DONE'

  function handleDeleteClick() {
    if (window.confirm('Supprimer cette tâche ?')) {
      onDelete(task.id)
    }
  }

  return (
    <article className="rounded-lg bg-white dark:bg-gray-800 p-3 shadow">
      <h3 className="font-semibold">{task.title}</h3>
      {!compact && <p className="text-sm text-gray-600 dark:text-gray-300">{task.description}</p>}
      <div className="mt-2 flex items-center gap-2">
        <PriorityBadge priority={task.priority} />
        {isLate && (
          <span className="rounded bg-red-600 px-2 py-1 text-xs font-medium text-white">
            En retard
          </span>
        )}
      </div>
      <div className="mt-2 flex items-center gap-2">
        <select
          value={task.status}
          onChange={(e) => onChangeStatus(task.id, e.target.value as TaskStatus)}
          className="rounded border px-2 py-1 text-sm"
        >
          <option value="TODO">À faire</option>
          <option value="DOING">En cours</option>
          <option value="DONE">Terminé</option>
        </select>
        <Link
          to={`tasks/${task.id}`}
          className="text-sm text-blue-600 underline"
        >
          Détails
        </Link>
        {canDelete && (
          <button
            onClick={handleDeleteClick}
            className="rounded bg-red-600 px-2 py-1 text-sm text-white"
          >
            Supprimer
          </button>
        )}
      </div>
    </article>
  )
}