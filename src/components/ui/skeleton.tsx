import * as React from 'react'
import { cn } from '@/lib/utils'

const Skeleton = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(' rounded-md bg-white/12', className)}
      {...props}
    />
  )
}

Skeleton.displayName = 'Skeleton'

export { Skeleton }

