import { Link } from 'react-router-dom'
import githubLogo from '@/assets/github-mark.svg'

export const Header = () => {
  return (
    <header className="border-b border-white/8 bg-black/30 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5">
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-semibold text-white hover:text-slate-200"
          aria-label="Go to GitHub Explorer home"
        >
          <img
            src={githubLogo}
            alt="GitHub logo"
            className="h-8 w-8"
            width={32}
            height={32}
          />
          <span>Display GitHub Users</span>
        </Link>
        <nav>
          <a
            className="text-base font-medium text-slate-300 hover:text-white"
            href="https://github.com"
            rel="noreferrer"
            target="_blank"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  )
}