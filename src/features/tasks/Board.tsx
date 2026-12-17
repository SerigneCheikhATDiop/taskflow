import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router'
import type { TaskStatus } from '../../api/types'
import { createTask, deleteTask, updateTaskStatus } from '../../api/tasksApi'
import type { NewTask } from '../../api/tasksApi'
import { useDebounce } from '../../hooks/useDebounce'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useTasks } from '../../hooks/useTasks'
import { Column } from './Column'
import { TaskCard } from './TaskCard'
import { TaskForm } from './TaskForm'
import { TaskStats } from './TaskStats'

interface BoardProps {
  projectId: number
  canDelete: boolean
}

const columns: { status: TaskStatus; title: string }[] = [
  { status: 'TODO', title: 'À faire' },
  { status: 'DOING', title: 'En cours' },
  { status: 'DONE', title: 'Terminé' },
]

function isTaskStatus(value: string | null): value is TaskStatus {
  return value === 'TODO' || value === 'DOING' || value === 'DONE'
}

export function Board({ projectId, canDelete }: BoardProps) {
  const { tasks, loading, error, reload } = useTasks(projectId)
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('q') ?? ''
  const statusParam = searchParams.get('status')
  const debouncedSearch = useDebounce(search, 300)
  const searchRef = useRef<HTMLInputElement>(null)

  useDocumentTitle(`TaskFlow – ${tasks.length} tâches`)

  useEffect(() => {
    searchRef.current?.focus()
  }, [])

  const query = debouncedSearch.trim().toLowerCase()
  const filteredTasks = tasks.filter((task) => {
    const matchesTitle = task.title.toLowerCase().includes(query)
    const matchesStatus =
      !isTaskStatus(statusParam) || task.status === statusParam
    return matchesTitle && matchesStatus
  })

  function updateParam(key: string, value: string, replace: boolean) {
    const next = new URLSearchParams(searchParams)
    if (value === '') {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    setSearchParams(next, { replace })
  }

  async function handleCreate(task: NewTask) {
    await createTask(task)
    reload()
  }

  async function handleChangeStatus(id: number, status: TaskStatus) {
    try {
      await updateTaskStatus(id, status)
      reload()
    } catch {
      window.alert('Le changement de statut a échoué.')
    }
  }

  async function handleDelete(id: number) {
    try {
      await deleteTask(id)
      reload()
    } catch {
      window.alert('La suppression a échoué.')
    }
  }

  let content

  if (loading) {
    content = <p className="p-4">Chargement…</p>
  } else if (error) {
    content = (
      <div className="p-4">
        <p className="text-red-600">{error}</p>
        <button
          onClick={reload}
          className="mt-2 rounded bg-blue-600 px-3 py-1 text-white"
        >
          Réessayer
        </button>
      </div>
    )
  } else {
    content = (
      <>
        <TaskStats tasks={tasks} />
        <div className="grid gap-4 p-4 md:grid-cols-3">
          {columns.map(({ status, title }) => {
            const columnTasks = filteredTasks.filter(
              (task) => task.status === status,
            )

            return (
              <Column key={status} title={title} count={columnTasks.length}>
                {columnTasks.length === 0 ? (
                  <p className="text-gray-500">Aucune tâche</p>
                ) : (
                  columnTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      canDelete={canDelete}
                      onChangeStatus={handleChangeStatus}
                      onDelete={handleDelete}
                    />
                  ))
                )}
              </Column>
            )
          })}
        </div>
      </>
    )
  }

  return (
    <>
      <TaskForm projectId={projectId} onCreate={handleCreate} />
      <div className="mx-4 mt-4 flex flex-col gap-3 md:flex-row">
        <div className="flex-1">
          <label htmlFor="search" className="block text-sm font-medium">
            Rechercher une tâche
          </label>
          <input
            id="search"
            ref={searchRef}
            type="search"
            value={search}
            onChange={(e) => updateParam('q', e.target.value, true)}
            placeholder="Titre de la tâche…"
            className="w-full rounded border bg-white dark:bg-gray-800 px-2 py-1"
          />
        </div>
        <div>
          <label htmlFor="status" className="block text-sm font-medium">
            Statut
          </label>
          <select
            id="status"
            value={isTaskStatus(statusParam) ? statusParam : ''}
            onChange={(e) => updateParam('status', e.target.value, false)}
            className="rounded border bg-white dark:bg-gray-800 px-2 py-1"
          >
            <option value="">Tous</option>
            <option value="TODO">À faire</option>
            <option value="DOING">En cours</option>
            <option value="DONE">Terminé</option>
          </select>
        </div>
      </div>
      {content}
    </>
  )
}