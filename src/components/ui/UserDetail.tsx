import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import type { GithubUserDetail } from '@/types/github'
import { Button } from './button'
import { Card } from './card'
import { DataDetailsUserSkeleton } from './DataTableSkeleton'

interface UserDetailProps {
  user: GithubUserDetail | null
  isLoading: boolean
  error: string | null
}
// Error state component
const ErrorState = ({ message }: { message: string }) => (
  <div className="flex flex-col items-center gap-4 rounded-2xl border border-red-400/30 bg-red-500/10 p-8 text-center text-white">
    <p className="text-sm text-red-200">{message}</p>
    <Button asChild variant="secondary" className="gap-2">
      <Link to="/users" aria-label="Back to users" className="flex items-center gap-2">
        <ArrowLeft className="h-4 w-4" />
        <span>Back to users</span>
      </Link>
    </Button>
  </div>
)

// Easing function for the count up animation
const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5)

const CountUp = ({ target, duration = 2000 }: { target: number; duration?: number }) => {
  const [value, setValue] = useState(0)

  useEffect(() => {
    let frame: number
    const start = performance.now()

    const tick = (now: number) => {
      const elapsed = Math.min((now - start) / duration, 1)
      const eased = easeOutQuint(elapsed)
      const nextValue = elapsed >= 1 ? target : Math.round(eased * target)
      setValue(nextValue)

      if (elapsed < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, duration])

  return <>{value.toLocaleString()}</>
}

export const UserDetail = ({ user, isLoading, error }: UserDetailProps) => {
  return (
    <Card>
      {isLoading && <DataDetailsUserSkeleton />}
      {error && !isLoading && <ErrorState message={error} />}
      {!isLoading && !error && user && (
        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
            <img
              src={user.avatar_url}
              alt={`${user.login} avatar`}
              className="h-32 w-32 rounded-full border border-white/20 object-cover shadow-lg shadow-violet-900/40"
            />
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold text-white">
                {user.name || user.login}
              </h2>
              <p className="text-sm text-slate-200/70">@{user.login}</p>
              {user.location && <p className="text-sm text-slate-200/80">{user.location}</p>}
            </div>
          </div>

          {user.bio && (
            <section className="space-y-2">
              <h3 className="text-lg font-semibold text-white">Bio</h3>
              <p className="text-sm text-slate-200/80">{user.bio}</p>
            </section>
          )}

          <section className="grid gap-4 text-white md:grid-cols-3">
            {[
              { label: 'Public Repositories', value: user.public_repos },
              { label: 'Followers', value: user.followers },
              { label: 'Following', value: user.following },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/12 bg-white/8 p-5 shadow-[0_10px_30px_-15px_rgba(8,2,29,0.8)] backdrop-blur-lg"
              >
                <p className="text-xs uppercase tracking-wide text-slate-200/70">
                  {item.label}
                </p>
                <p className="mt-3 font-serif text-2xl font-semibold">
                  <CountUp target={item.value} />
                </p>
              </div>
            ))}
          </section>

          <div className="flex justify-end">
            <Button asChild>
              <a href={user.html_url} target="_blank" rel="noreferrer">
                View on GitHub
              </a>
            </Button>
          </div>
        </div>
      )}
    </Card>
  )
}

