import { useEffect, useState } from 'react'
import { getMemberships } from '../api/projectsApi'
import type { MembershipWithProject } from '../api/types'
import { useAuth } from '../features/auth/useAuth'

// Projets de l'utilisateur connecté, avec son rôle dans chacun
export function useMemberships() {
  const { user } = useAuth()
  const userId = user?.id
  const [memberships, setMemberships] = useState<MembershipWithProject[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    if (userId === undefined) return
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    getMemberships(userId, controller.signal)
      .then((data) => {
        setMemberships(data)
        setLoading(false)
      })
      .catch(() => {
        if (controller.signal.aborted) return
        setError('Impossible de charger les projets. Le serveur est-il lancé ?')
        setLoading(false)
      })

    return () => controller.abort()
  }, [userId, reloadKey])

  return { memberships, loading, error, reload: () => setReloadKey((k) => k + 1) }
}
