import * as React from 'react'

import { cn } from '@/lib/utils'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'h-10 w-full min-w-0 rounded-lg border border-white/15 bg-white/10 px-3 text-sm text-white placeholder:text-slate-300/60 shadow-[0_0_0_1px_rgba(255,255,255,0.08)] backdrop-blur transition-[border,box-shadow,color] focus-visible:border-indigo-900 focus-visible:outline-none  focus-visible:ring-violet-400/30 disabled:pointer-events-none disabled:opacity-50',
        'file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-white',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
