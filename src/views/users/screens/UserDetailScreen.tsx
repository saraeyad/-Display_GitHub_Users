import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { UserDetail } from '@/components/ui/UserDetail'
import { useUserDetail } from '../hooks/useUserDetail'

const UserDetailScreen = () => {
  const { login } = useParams<{ login: string }>()
  const { user, isLoading, error } = useUserDetail(login)

  return (
    <div className="space-y-8 text-white">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold">{user?.name || user?.login || 'User details'}</h1>
          <p className="text-sm text-slate-200/70">
            Explore public information about this GitHub account.
          </p>
        </div>
        <Button
          asChild
          variant="outline"
          className="border-white/20 gap-2"
        >
          <Link to="/users" aria-label="Back to users list" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to list</span>
          </Link>
        </Button>
      </div>

      <UserDetail user={user} isLoading={isLoading} error={error} />
    </div>
  )
}

export default UserDetailScreen