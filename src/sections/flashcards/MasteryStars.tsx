import { useSyncExternalStore } from 'react'
import type { LanguageOptionsType } from '@/assets/Flashcards/Flashcards.type'
import { getMastery, getStats, MAX_LEVEL, subscribeStats } from './deckStats'

// A card's mastery level in its deck's language, as stars in the card's top-left
// corner: one filled star per level, the rest faint (★★☆☆☆ is level 2)
export const MasteryStars = ({
  lang,
  cardId,
}: {
  lang: LanguageOptionsType
  cardId: string
}) => {
  const stats = useSyncExternalStore(subscribeStats, getStats)
  const level = getMastery(stats, lang, cardId)
  return (
    <span
      className="pointer-events-none absolute top-2 left-3 z-10 text-sm tracking-tight"
      aria-label={`Mastery level ${level} of ${MAX_LEVEL}`}
    >
      {Array.from({ length: MAX_LEVEL }, (_, i) => (
        <span
          key={i}
          aria-hidden
          className={i < level ? 'text-amber-400' : 'text-neutral-300'}
        >
          ★
        </span>
      ))}
    </span>
  )
}
