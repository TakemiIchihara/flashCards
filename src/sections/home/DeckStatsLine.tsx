import { useEffect, useState, useSyncExternalStore } from 'react'
import {
  getStats,
  getTimesCompleted,
  subscribeStats,
} from '@/sections/flashcards/deckStats'

// When the browser is next idle (Safari has no requestIdleCallback)
const whenIdle = (run: () => void) => {
  if ('requestIdleCallback' in window) {
    const id = requestIdleCallback(run, { timeout: 2000 })
    return () => cancelIdleCallback(id)
  }
  const id = setTimeout(run, 200)
  return () => clearTimeout(id)
}

// "12 words · ✓ 3" in a home card's top-left corner: how many cards the deck has
// and how many times it has been finished. The word count needs the deck's cards,
// so they're downloaded once the page is idle (which also makes opening it instant).
export const DeckStatsLine = ({
  path,
  load,
}: {
  path: string
  load: () => Promise<{ cards: unknown[] }>
}) => {
  const [words, setWords] = useState<number | null>(null)
  useEffect(() => {
    let live = true
    const cancel = whenIdle(() => {
      load().then(
        (deck) => live && setWords(deck.cards.length),
        () => {} // offline: just no count
      )
    })
    return () => {
      live = false
      cancel()
    }
  }, [load])

  const stats = useSyncExternalStore(subscribeStats, getStats)
  const times = getTimesCompleted(stats, path)

  return (
    <span className="absolute top-2.5 left-3 text-sm font-medium tracking-normal text-white/85">
      {words !== null && `${words} words`}
      {words !== null && times > 0 && ' · '}
      {times > 0 && (
        <>
          <span aria-hidden>✓ </span>
          {times}
          <span className="sr-only"> times completed</span>
        </>
      )}
    </span>
  )
}
