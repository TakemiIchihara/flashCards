import { Link, useLocation } from 'react-router'
import { homePath, langFromDeckPath } from '@/sections/flashcards/deckRoutes'
import { useAuth } from '@/auth/useAuth'

export const NavBar = () => {
  const { pathname } = useLocation()
  // from a deck, go back to that deck's language instead of the first panel
  const lang = langFromDeckPath(pathname)
  const { user, ready } = useAuth()

  return (
    // White with "difference" blending: the logo and link invert whatever is
    // behind them, so they stay readable over light and dark backgrounds alike.
    // The blend is on this container (the nav's stacking context); set on the
    // links inside, they would only blend with the nav's own empty background.
    <div className="absolute z-100 flex h-20 w-full items-start justify-between px-10 pt-6 text-white mix-blend-difference">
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
