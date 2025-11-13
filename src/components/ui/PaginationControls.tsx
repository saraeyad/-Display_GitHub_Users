import { Button } from './button'
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react'

interface PaginationControlsProps {
  page: number
  totalPages: number
  canGoPrev: boolean
  canGoNext: boolean
  onFirst: () => void
  onPrev: () => void
  onNext: () => void
  onLast: () => void
  pageSize: number
  visibleCount: number
  totalCount: number
}

export const PaginationControls = ({
  page,
  totalPages,
  canGoPrev,
  canGoNext,
  onFirst,
  onPrev,
  onNext,
  onLast,
  pageSize,
  visibleCount,
  totalCount,
}: PaginationControlsProps) => {
  return (
    <div className="mt-4 flex flex-col items-center justify-center gap-3 text-xs text-slate-300">
      <div className="flex w-full items-center justify-between gap-2 p-3">
        <p>
          Showing {visibleCount} of {totalCount} users (per page {pageSize})
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="h-8 w-8 border-white/20 p-0 hover:bg-white/10"
            disabled={!canGoPrev}
            onClick={onFirst}
            aria-label="Go to first page"
          >
            <ChevronsLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 border-white/20 p-0 hover:bg-white/10"
            disabled={!canGoPrev}
            onClick={onPrev}
            aria-label="Go to previous page"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="px-2 text-sm">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="outline"
            className="h-8 w-8 border-white/20 p-0 hover:bg-white/10"
            disabled={!canGoNext}
            onClick={onNext}
            aria-label="Go to next page"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="h-8 w-8 border-white/20 p-0 hover:bg-white/10"
            disabled={!canGoNext}
            onClick={onLast}
            aria-label="Go to last page"
          >
            <ChevronsRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}