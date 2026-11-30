import { useEffect, useState } from 'react'
import type { CommentWithUser, Task } from '../api/types'
import { getComments } from '../api/commentsApi'
import { getTask } from '../api/tasksApi'

export function useTaskDetail(taskId: number) {
  const [task, setTask] = useState<Task | null>(null)
  const [comments, setComments] = useState<CommentWithUser[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    Promise.all([
      getTask(taskId, controller.signal),
      getComments(taskId, controller.signal),
    ])
      .then(([taskData, commentsData]) => {
        setTask(taskData)
        setComments(commentsData)
        setLoading(false)
      })
      .catch(() => {
        if (controller.signal.aborted) return
        setError('Impossible de charger la tâche.')
        setLoading(false)
      })

    return () => controller.abort()
  }, [taskId])

  return { task, comments, loading, error }
}