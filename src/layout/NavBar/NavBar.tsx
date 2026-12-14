import { Link, useLocation } from 'react-router'
import { homePath, langFromDeckPath } from '@/sections/flashcards/deckRoutes'
import { useAuth } from '@/auth/useAuth'
import { registerNav } from './navVisibility'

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
    <div
      className="absolute z-100 flex h-20 w-full items-start justify-between pt-6 pr-6 pl-4 text-white mix-blend-difference will-change-transform"
      // the home screen's title pushes it up as you scroll (see navVisibility.ts)
      ref={registerNav}
    >
      <Link
        to={lang ? homePath(lang) : '/'}
        className="text-xl font-extrabold tracking-wider"
      >
        Flashcards
      </Link>
      {ready && (
        <div className="flex gap-5">
          <Link
            to="/archive"
            className="text-base font-medium underline-offset-4 hover:underline"
          >
            Archive
          </Link>
          <Link
            to="/account"
            className="text-base font-medium underline-offset-4 hover:underline"
          >
            {user ? 'Account' : 'Sign in'}
          </Link>
        </div>
      )}
    </div>
  )
}
