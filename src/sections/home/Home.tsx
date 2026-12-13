import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { useSearchParams } from 'react-router'
import { LANGUAGE_OPTIONS } from '@/assets/Flashcards/Flashcards.type'
import { parseHomeLang } from '@/sections/flashcards/deckRoutes'
import { useBackground } from '@/layout/Background/backgroundContext'
import { HomeLayout } from './Home.layout'

export const Home = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [searchParams, setSearchParams] = useSearchParams()
  const lang = parseHomeLang(searchParams.get('lang'))
  // The shared blob background (drawn by App, behind every page) follows the
  // carousel, so swiping blends one language's colours into the next. Until it's
  // ready, each panel shows its own CSS gradient (and keeps it without WebGL).
  const { position, ready: blobsReady } = useBackground()
  const followCarousel = useCallback(() => {
    const container = containerRef.current
    if (container)
      position.set(container.scrollLeft / (container.clientWidth || 1))
  }, [position])

  // Once a swipe settles on a panel, put its language in the URL so a refresh
  // stays there. replace: true keeps swipes out of the back-button history.
  const handleScroll = () => {
    clearTimeout(scrollTimer.current)
    scrollTimer.current = setTimeout(() => {
      const container = containerRef.current
      if (!container) return
      const index = Math.round(container.scrollLeft / container.clientWidth)
      // a finger held still mid-swipe isn't settled: updating the URL then would
      // make the effect below jump the carousel out from under it
      if (Math.abs(container.scrollLeft - index * container.clientWidth) > 1)
        return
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
    followCarousel()
  }, [lang, followCarousel])

  // A new window width changes the panel width, and so where the carousel is
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const resizeObserver = new ResizeObserver(followCarousel)
    resizeObserver.observe(container)
    return () => resizeObserver.disconnect()
  }, [followCarousel])

  return (
    <div
      ref={containerRef}
      onScroll={() => {
        followCarousel()
        handleScroll()
      }}
      className="flex h-dvh w-screen snap-x snap-mandatory overflow-x-scroll"
    >
      {LANGUAGE_OPTIONS.map((lang) => (
        <section
          key={lang}
          className="h-fit w-screen shrink-0 snap-end overflow-hidden"
        >
          <HomeLayout lang={lang} fallbackVisible={!blobsReady} />
        </section>
      ))}
    </div>
  )
}
