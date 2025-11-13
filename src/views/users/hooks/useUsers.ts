import { useCallback, useEffect, useMemo, useState } from 'react'
import { githubService } from '@/services/githubService'
import type { GithubUser } from '@/types/github'

interface UseUsersOptions {
  initialSearch?: string
}

export const useUsers = ({ initialSearch = '' }: UseUsersOptions = {}) => {
  const [users, setUsers] = useState<GithubUser[]>([])
  const [search, setSearch] = useState(initialSearch)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchUsers = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await githubService.listUsers()
      setUsers(data)
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to load GitHub users'
      setError(message)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.login.toLowerCase().includes(search.toLowerCase()),
    )
  }, [users, search])

  return {
    users: filteredUsers,
    isLoading,
    error,
    search,
    setSearch,
    refetch: fetchUsers,
  }
}

