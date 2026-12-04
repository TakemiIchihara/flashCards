import { useEffect, useLayoutEffect, useRef } from 'react'
import { useSearchParams } from 'react-router'
import { LANGUAGE_OPTIONS } from '@/assets/Flashcards/Flashcards.type'
import { parseHomeLang } from '@/sections/flashcards/deckRoutes'
import { HomeLayout } from './Home.layout'

export const Home = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [searchParams, setSearchParams] = useSearchParams()
  const lang = parseHomeLang(searchParams.get('lang'))

  // Once a swipe settles on a panel, put its language in the URL so a refresh
  // stays there. replace: true keeps swipes out of the back-button history.
  const handleScroll = () => {
    clearTimeout(scrollTimer.current)
    scrollTimer.current = setTimeout(() => {
      const container = containerRef.current
      if (!container) return
      const index = Math.round(container.scrollLeft / container.clientWidth)
      const settled = LANGUAGE_OPTIONS[index]
      if (settled && settled !== lang)
        setSearchParams({ lang: settled }, { replace: true })
    }, 150)
  }

  useEffect(() => () => clearTimeout(scrollTimer.current), [])

  // Open on the language in the URL (?lang=DE), e.g. when coming back from a deck.
  // Runs before paint, so the first panel never flashes on screen.
  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container || !lang) return
    const target = LANGUAGE_OPTIONS.indexOf(lang) * container.clientWidth
    // after a swipe the URL catches up to where we already are, so don't move
    if (Math.abs(container.scrollLeft - target) > 1)
      container.scrollLeft = target
  }, [lang])

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      className="flex h-dvh w-screen snap-x snap-mandatory overflow-x-scroll"
    >
      {LANGUAGE_OPTIONS.map((lang) => (
        <section
          key={lang}
          className="h-fit w-screen shrink-0 snap-end overflow-hidden"
        >
          <HomeLayout lang={lang} />
        </section>
      ))}
    </div>
  )
}
