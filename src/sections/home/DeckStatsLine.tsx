import { useEffect, useState, useSyncExternalStore } from 'react'
import {
  getStats,
  getTimesCompleted,
  isDue,
  subscribeStats,
} from '@/sections/flashcards/deckStats'
import type { LanguageOptionsType } from '@/assets/Flashcards/Flashcards.type'

// When the browser is next idle (Safari has no requestIdleCallback)
const whenIdle = (run: () => void) => {
  if ('requestIdleCallback' in window) {
    const id = requestIdleCallback(run, { timeout: 2000 })
    return () => cancelIdleCallback(id)
  }
  const id = setTimeout(run, 200)
  return () => clearTimeout(id)
}

// "4 due / 12 words / ✓3", stacked in a home card's top-left corner: how many of its
// cards are due for review, how many cards the deck has, and how many times it
// has been finished. The counts need the deck's cards, so they're downloaded once
// the page is idle (which also makes opening the deck instant).
export const DeckStatsLine = ({
  path,
  lang,
  load,
}: {
  path: string
  lang: LanguageOptionsType
  load: () => Promise<{ cards: { id: string }[] }>
}) => {
  const [ids, setIds] = useState<string[] | null>(null)
  useEffect(() => {
    let live = true
    const cancel = whenIdle(() => {
      load().then(
        (deck) => live && setIds(deck.cards.map((card) => card.id)),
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
  const words = ids?.length ?? null
  const due = ids?.filter((id) => isDue(stats, lang, id)).length ?? null

  return (
    // stacked: due (or all caught up), word count, then times completed
    <span className="absolute top-2.5 left-3 flex flex-col items-start text-sm/[1.3] font-medium tracking-normal text-white/85">
      {due !== null && (
        <span className={due > 0 ? 'font-bold text-white' : ''}>
          {due > 0 ? `${due} due` : 'All caught up'}
        </span>
      )}
      {words !== null && <span>{words} words</span>}
      {times > 0 && (
        <span>
          <span aria-hidden>✓</span>
          {times}
          <span className="sr-only"> times completed</span>
        </span>
      )}
    </span>
  )
}
