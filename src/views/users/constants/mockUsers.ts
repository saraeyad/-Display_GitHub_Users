import type { GithubUser, GithubUserDetail } from '@/types/github'

export const mockUsers: GithubUserDetail[] = [
  {
    id: 1,
    login: 'gaearon',
    avatar_url: 'https://avatars.githubusercontent.com/u/810438?v=4',
    html_url: 'https://github.com/gaearon',
    name: 'Dan Abramov',
    bio: 'Working on React. Co-author of Redux and Create React App.',
    location: 'London, UK',
    public_repos: 289,
    followers: 88000,
    following: 173,
  },
  {
    id: 2,
    login: 'torvalds',
    avatar_url: 'https://avatars.githubusercontent.com/u/1024025?v=4',
    html_url: 'https://github.com/torvalds',
    name: 'Linus Torvalds',
    bio: 'Linux kernel creator.',
    location: 'Portland, OR',
    public_repos: 6,
    followers: 350000,
    following: 0,
  },
  {
    id: 3,
    login: 'yyx990803',
    avatar_url: 'https://avatars.githubusercontent.com/u/499550?v=4',
    html_url: 'https://github.com/yyx990803',
    name: 'Evan You',
    bio: 'Creator of Vue.js',
    location: 'Singapore',
    public_repos: 277,
    followers: 120000,
    following: 308,
  },
]

export const minimalMockUsers: GithubUser[] = mockUsers.map(
  ({ id, login, avatar_url, html_url }) => ({
    id,
    login,
    avatar_url,
    html_url,
  }),
)

