import { Skeleton } from './skeleton'
import { TableBody, TableCell, TableRow } from './table'

export const DataListUsersSkeleton = ({ length = 5 }: { length?: number }) => (
  <TableBody>
    {Array.from({ length }).map((_, index) => (
      <TableRow key={index} className="border-white/10">
        <TableCell className="px-5 py-4">
          <div className="flex items-center gap-3">
            <Skeleton className="h-12 w-12 rounded-full bg-white/15" />
            <Skeleton className="h-4 w-32 bg-white/15" />
          </div>
        </TableCell>
        <TableCell className="px-5 py-4">
          <div className="flex justify-end">
            <Skeleton className="h-8 w-24 bg-white/15" />
          </div>
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
)

export const DataDetailsUserSkeleton = () => (
  <div className="flex flex-col gap-6">
    <div className="flex items-center gap-6">
      <Skeleton className="h-32 w-32 rounded-full bg-white/15" />
      <div className="flex flex-1 flex-col gap-3">
        <Skeleton className="h-6 w-48 bg-white/15" />
        <Skeleton className="h-4 w-32 bg-white/15" />
        <Skeleton className="h-4 w-24 bg-white/15" />
      </div>
    </div>
    <div className="grid gap-4 md:grid-cols-2">
      {Array.from({ length: 4 }).map((_, index) => (
        <Skeleton key={index} className="h-24 w-full rounded-lg bg-white/15" />
      ))}
    </div>
  </div>
)
 