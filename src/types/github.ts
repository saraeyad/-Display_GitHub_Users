export interface GithubUser {
  id: number
  login: string
  avatar_url: string
  html_url: string
}

export interface GithubUserDetail extends GithubUser {
  name: string | null
  bio: string | null
  location: string | null
  public_repos: number
  followers: number
  following: number
}

