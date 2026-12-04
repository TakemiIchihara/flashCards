import { Link, useLocation } from 'react-router'
import { homePath, langFromDeckPath } from '@/sections/flashcards/deckRoutes'

export const NavBar = () => {
  const { pathname } = useLocation()
  // from a deck, go back to that deck's language instead of the first panel
  const lang = langFromDeckPath(pathname)

  return (
    <div className="absolute z-100 h-20 w-full px-10 pt-6">
      <Link
        to={lang ? homePath(lang) : '/'}
        className="text-lg font-bold tracking-wider"
      >
        Flashcards
      </Link>
    </div>
  )
}
