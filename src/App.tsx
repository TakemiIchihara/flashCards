import { FlashcardsRunner } from './sections/flashcards/Flashcards.runner'
import { NavBar } from './layout/NavBar/NavBar'
import { lazy, Suspense } from 'react'
import {
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router'
import { Home } from './sections/home/Home'
import {
  findDeck,
  langFromDeckPath,
  redirectFromOldPath,
} from './sections/flashcards/deckRoutes'
import {
  BackgroundProvider,
  SharedBackground,
} from './layout/Background/Background'
import { DeckTransitionProvider } from './layout/DeckTransition/DeckTransition'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { Account } from './sections/account/Account'
import { Archive } from './sections/archive/Archive'
import { useAuth } from './auth/useAuth'

// Developer tool, so only downloaded when someone opens /voice-samples
const VoiceSamples = lazy(() =>
  import('@/VoiceSamples').then((m) => ({ default: m.VoiceSamples }))
)

const NotFound = () => {
  const { pathname } = useLocation()
  const newPath = redirectFromOldPath(pathname)
  if (newPath) return <Navigate to={newPath} replace />

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4">
      <h2>Page not found</h2>
      <Link to="/">Go back to HOME</Link>
    </div>
  )
}

const DeckPage = () => {
  const { lang, kind, category } = useParams()
  const found = findDeck(lang, kind, category)
  if (!found) return <NotFound />

  // keyed so switching decks resets the runner, which then resumes the new deck's saved spot
  return (
    <FlashcardsRunner
      key={`${lang}/${kind}/${category}`}
      lang={found.lang}
      deck={found.deck}
      progressKey={found.path}
    />
  )
}

const Loading = () => (
  <div className="flex h-full w-full items-center justify-center">
    <p>Loading…</p>
  </div>
)

const LoadFailed = () => (
  <div className="flex h-full w-full flex-col items-center justify-center gap-4">
    <h2>Couldn't load this page</h2>
    <p>Check your connection and try again.</p>
    <button
      className="cursor-pointer rounded-full border px-4 py-2"
      onClick={() => window.location.reload()}
    >
      Try again
    </button>
    <Link to="/">Go back to HOME</Link>
  </div>
)

function App() {
  const { pathname } = useLocation()
  // wait until we know who's signed in (and have their saved progress) before showing pages
  const { ready } = useAuth()
  // The home screen and deck pages share one blob background, which stays mounted
  // while you move between them; other pages (account, etc.) go without
  const deckLang = langFromDeckPath(pathname)
  const showBackground = pathname === '/' || deckLang !== null
  return (
    <BackgroundProvider>
      <DeckTransitionProvider>
        <div className="app-shell">
          <NavBar />
          {/* page-container (isolate keeps the background's -z-10 in here) */}
          <div className="relative isolate h-dvh w-screen">
            {showBackground && <SharedBackground deckLang={deckLang} />}
            {/* keyed by path so an error on one page clears when you navigate away */}
            <ErrorBoundary key={pathname} fallback={<LoadFailed />}>
              <Suspense fallback={<Loading />}>
                {!ready ? (
                  <Loading />
                ) : (
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route
                      path="/flashcards/:lang/:kind/:category"
                      element={<DeckPage />}
                    />
                    <Route path="/account" element={<Account />} />
                    <Route path="/archive" element={<Archive />} />
                    <Route path="/voice-samples" element={<VoiceSamples />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                )}
              </Suspense>
            </ErrorBoundary>
          </div>
        </div>
      </DeckTransitionProvider>
    </BackgroundProvider>
  )
}

export default App
