import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useUsers } from '../hooks/useUsers'
import { UserList } from '@/components/ui/UserList'

const UsersListScreen = () => {
  const { users, isLoading, error, search, setSearch, refetch } = useUsers()
 
  return (
    <div className="space-y-8">
      <header className="space-y-3 text-white">
        <h1 className="text-3xl font-semibold tracking-tight">GitHub Users</h1>
        <p className="max-w-2xl text-sm text-slate-200/70">
          Browse GitHub profiles, filter by username, and jump into rich detail views.
        </p>
      </header>
      
      <Card>
        <CardHeader className="md:flex-row md:items-center md:justify-between md:gap-6">
          <div className="space-y-1">
            <CardTitle>Users</CardTitle>
            <CardDescription>
              Real-time list of public GitHub accounts powered by the GitHub API.
            </CardDescription>
          </div>
          <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center">
            <Input
              placeholder="Search by username..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search users by username"
            />
            <Button onClick={refetch} disabled={isLoading} variant="default">
              Refresh
            </Button>
          </div>
        </CardHeader>

        <CardContent className="overflow-hidden rounded-xl border border-white/10 bg-white/5 p-0 backdrop-blur">
          <UserList
            users={users}
            isLoading={isLoading}
            error={error}
            onRetry={refetch}
          />
        </CardContent>
      </Card>
    </div>
  )
}

export default UsersListScreen

