import type { FC } from 'react'

export const Preloader: FC = () => {
  return (
    <div className="fixed inset-0 flex h-full w-full flex-col items-center justify-center gap-6 bg-slate-950 text-slate-200">
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div className="absolute h-16 w-16 rounded-full border-4 border-slate-700/60" />
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-transparent border-t-sky-400 border-l-violet-500" />
      </div>
      <p className="text-sm text-slate-300">Loading GitHub Users…</p>
    </div>
  )
}
