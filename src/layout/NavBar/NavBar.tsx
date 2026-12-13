import { Link, useLocation } from 'react-router'
import { homePath, langFromDeckPath } from '@/sections/flashcards/deckRoutes'
import { useAuth } from '@/auth/useAuth'

export const NavBar = () => {
  const { pathname } = useLocation()
  // from a deck, go back to that deck's language instead of the first panel
  const lang = langFromDeckPath(pathname)
  const { user, ready } = useAuth()

  return (
    <div className="absolute z-100 flex h-20 w-full items-start justify-between px-10 pt-6">
      <Link
        to={lang ? homePath(lang) : '/'}
        className="text-lg font-bold tracking-wider"
      >
        Flashcards
      </Link>
      {ready && (
        <Link
          to="/account"
          className="text-sm underline-offset-4 hover:underline"
        >
          {user ? 'Account' : 'Sign in'}
        </Link>
      )}
    </div>
  )
}
