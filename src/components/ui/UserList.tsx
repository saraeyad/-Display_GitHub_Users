import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, UserRoundPen } from 'lucide-react'
import { Button } from './button'
import { DataListUsersSkeleton } from './DataTableSkeleton'
import type { GithubUser } from '@/types/github'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip'
import { PaginationControls } from './PaginationControls'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './table'

interface UserListProps {
  users: GithubUser[]
  isLoading: boolean
  error: string | null
  onRetry: () => void
}

const EmptyState = ({ message }: { message: string }) => (
  <div className="flex flex-col items-center justify-center gap-3 py-10 text-center text-sm text-slate-200/70">
    <p>{message}</p>
  </div>
)

const ErrorState = ({
  message,
  onRetry,
}: {
  message: string
  onRetry: () => void
}) => (
  <div className="flex flex-col items-center justify-center gap-4 py-10 text-center text-white">
    <p className="text-sm text-red-300/90">{message}</p>
    <Button onClick={onRetry} variant="outline">
      Retry
    </Button>
  </div>
)

export const UserList = ({
  users,
  isLoading,
  error,
  onRetry,
}: UserListProps) => {
  const pageSize = 3
  const [page, setPage] = useState(1)

  useEffect(() => {
    setPage(1)
  }, [users])

  const totalPages = Math.max(Math.ceil(users.length / pageSize), 1)

  useEffect(() => {
    setPage((prev) => Math.min(prev, totalPages))
  }, [totalPages])

  const displayedUsers = useMemo(() => {
    const start = (page - 1) * pageSize
    return users.slice(start, start + pageSize)
  }, [users, page, pageSize])

  const canGoPrev = page > 1
  const canGoNext = page < totalPages

  const goToPage = (nextPage: number) => {
    setPage(Math.min(Math.max(nextPage, 1), totalPages))
  }


  return (
    <TooltipProvider delayDuration={150}>
      <div className="overflow-x-auto rounded-lg">
        <Table className="min-w-full text-left text-sm text-white/90">
          <TableHeader className="text-xs uppercase tracking-wide text-slate-200/70">
            <TableRow className="border-white/10">
              <TableHead className="pl-10 py-3 font-medium text-white/80">
                Username
              </TableHead>
              <TableHead className="pr-14 py-3 text-right font-medium text-white/80">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          {isLoading ? (
            <DataListUsersSkeleton length={pageSize} />
          ) : (
            <TableBody>
              {displayedUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <img
                        src={user.avatar_url}
                        alt={`${user.login} avatar`}
                        className="h-12 w-12 rounded-full border border-white/20 shadow-lg shadow-violet-900/20"
                        loading="lazy"
                      />
                        <span>{user.login}</span>
                    </div>
                  </TableCell>
                  <TableCell className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            asChild
                            variant="outline"
                            className="border-none px-2"
                          >
                            <Link to={`/users/${user.login}`} aria-label="View details">
                              <Eye className="h-4 w-4" />
                            </Link>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <span>View user details</span>
                        </TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            asChild
                            variant="outline"
                            className="border-none px-2"
                          >
                            <a
                              href={user.html_url}
                              target="_blank"
                              rel="noreferrer"
                              aria-label="View GitHub profile"
                            >
                              <UserRoundPen className="h-4 w-4" />
                            </a>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <span>View GitHub profile</span>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          )}
        </Table>
      

      {!isLoading && !error && users.length === 0 && (
        <EmptyState message="No results found" />
      )}
      {error && <ErrorState message={error} onRetry={onRetry} />}
      {!isLoading && !error && users.length > 0 && (
        <PaginationControls
          page={page}
          totalPages={totalPages}
          canGoPrev={canGoPrev}
          canGoNext={canGoNext}
          onFirst={() => goToPage(1)}
          onPrev={() => goToPage(page - 1)}
          onNext={() => goToPage(page + 1)}
          onLast={() => goToPage(totalPages)}
          pageSize={pageSize}
          visibleCount={displayedUsers.length}
          totalCount={users.length}
        />
      )}
      </div>
    </TooltipProvider>
  )
}