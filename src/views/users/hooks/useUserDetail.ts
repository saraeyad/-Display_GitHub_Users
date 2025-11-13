import { useCallback, useEffect, useState } from 'react'
import { githubService } from '@/services/githubService'
import type { GithubUserDetail } from '@/types/github'

export const useUserDetail = (login: string | undefined) => {
  const [user, setUser] = useState<GithubUserDetail | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)


  const fetchUser = useCallback(async (): Promise<void> => {
    if (!login) {
      setError('username is required')
      return
    }
      setIsLoading(true)
      setError(null)
      
      try {
        const data = await githubService.getUser(login)
        setUser(data)
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Failed to load GitHub user'
        setError(message)
      } finally {
        setIsLoading(false)
      }
    }, [login])

  useEffect(() => {
    fetchUser() 
  }, [fetchUser])

  return { user, isLoading, error }
}

