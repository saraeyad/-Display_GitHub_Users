import type { GithubUser, GithubUserDetail } from '@/types/github'
import { mockUsers, minimalMockUsers } from '@/views/users/constants/mockUsers'

const GITHUB_BASE_URL = 'https://api.github.com'

//const useMockData = import.meta.env.VITE_USE_MOCK_DATA == 'false'
const useMockData = false;

const checkResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const error = new Error(`GitHub API responded with ${response.status}`)
    throw error
  }
  return (await response.json()) as T 
}

const getUsersFromApi = async (): Promise<GithubUser[]> => {
  const response = await fetch(`${GITHUB_BASE_URL}/users`)
  const data = await checkResponse<GithubUser[]>(response)
  return data
}

const getUserFromApi = async (login: string): Promise<GithubUserDetail> => {
  const response = await fetch(`${GITHUB_BASE_URL}/users/${login}`)
  const data = await checkResponse<GithubUserDetail>(response)
  return data
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))


export const githubService = {
  async listUsers(): Promise<GithubUser[]> {
    if (useMockData) {
      await delay(400)
      return minimalMockUsers
    }

    return getUsersFromApi()
  },
  async getUser(login: string): Promise<GithubUserDetail> {
    if (useMockData) {
      await delay(300)
      const user = mockUsers.find((item) => item.login === login)
      if (!user) {
        const error = new Error('User not found');
        (error as Error & { status?: number }).status = 404;
        throw error;
      }
      return user
    }

    return getUserFromApi(login)
  },
}

