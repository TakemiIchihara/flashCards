import { useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import {
  LANGUAGE_OPTIONS,
  type LanguageOptionsType,
} from '@/assets/Flashcards/Flashcards.type'
import { BlobBackground } from '@/components/BlobBackground'
import {
  fallbackGradient,
  LANGUAGE_LIST_CONFIG,
} from '@/sections/home/languageConfig'
import {
  BackgroundContext,
  createPositionStore,
  useBackground,
} from './backgroundContext'

// Each panel's flag colours, in panel order
const PALETTES = LANGUAGE_OPTIONS.map(
  (lang) => LANGUAGE_LIST_CONFIG[lang].bgColor
)

export const BackgroundProvider = ({ children }: { children: ReactNode }) => {
  const [position] = useState(createPositionStore)
  const [ready, setReady] = useState(false)
  const value = useMemo(
    () => ({ position, ready, setReady }),
    [position, ready]
  )
  return (
    <BackgroundContext.Provider value={value}>
      {children}
    </BackgroundContext.Provider>
  )
}

// The blob background behind the home carousel and the deck pages. It stays mounted
// while you move between them, so opening a deck keeps the very same gradient.
// deckLang: the language of the deck being shown, or null on the home page (where
// the carousel moves the background itself as you swipe).
// Its parent needs `relative isolate`.
export const SharedBackground = ({
  deckLang,
}: {
  deckLang: LanguageOptionsType | null
}) => {
  const { position, ready, setReady } = useBackground()

  useLayoutEffect(() => {
    if (deckLang) position.set(LANGUAGE_OPTIONS.indexOf(deckLang))
  }, [deckLang, position])

  // no longer drawing once this unmounts (e.g. on the account page)
  useLayoutEffect(() => () => setReady(false), [setReady])

  return (
    <>
      {/* a deck page's plain gradient, until the blobs are ready (home panels
          have their own, since each one has different colours) */}
      {deckLang && (
        <div
          aria-hidden
          className={`absolute inset-0 -z-10 transition-opacity duration-700 ${
            ready ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ background: fallbackGradient(deckLang) }}
        />
      )}
      <BlobBackground
        palettes={PALETTES}
        position={position}
        onReady={() => setReady(true)}
      />
    </>
  )
}
