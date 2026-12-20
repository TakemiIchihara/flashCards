import { use, useState, useSyncExternalStore } from 'react'
import {
  type LanguageCodesType,
  type CardKinds,
  type FlashcardsType,
  type LanguageOptionsType,
} from '../../assets/Flashcards/Flashcards.type'
import { FlashcardsLayout, type KindAndCard } from './Flashcards.layout'
import { Link } from 'react-router'
import type { LazyDeck } from '@/assets/Flashcards/lazyDeck'
import { markDeckDone } from './deckProgress'
import { homePath } from './deckRoutes'
import { DeckControls } from './DeckControls'
import { stopSpeech } from '@/utils/speak'
import {
  addCompletion,
  daysUntilDue,
  getStats,
  isDue,
  reviewCard,
  subscribeStats,
} from './deckStats'
import type { MLChange } from '@/hooks/useSwipeableCard'

// The order languages appear (and are read aloud) on noun cards
const NOUN_LANGUAGES: LanguageCodesType[] = ['DE', 'IT', 'ES', 'CN', 'KR', 'JP']

type FlashcardsRunnerProps = {
  lang: LanguageOptionsType
  deck: LazyDeck<CardKinds>
  // identifies this deck in saved progress (its URL path)
  progressKey: string
}

function getVisible<T extends { id: string }>(
  cards: T[],
  currentIndex: number
) {
  return [
    { card: cards[currentIndex], isFront: true },
    cards[currentIndex + 1] && {
      card: cards[currentIndex + 1],
      isFront: false,
    },
  ].filter(Boolean) as { card: T; isFront: boolean }[]
}

// When there's nothing (left) to review: when the next card is due, or that
// every card is mastered
const EndMessage = ({
  lang,
  cardIds,
  reviewedNow,
}: {
  lang: LanguageOptionsType
  cardIds: string[]
  // cards were reviewed in this visit (rather than none being due on opening)
  reviewedNow: boolean
}) => {
  const stats = useSyncExternalStore(subscribeStats, getStats)
  const nextDue = Math.min(
    ...cardIds.map((id) => daysUntilDue(stats, lang, id))
  )
  if (nextDue === Infinity)
    return (
      <>
        <h2>Every card here is mastered ★</h2>
        <Link to="/archive" className="underline">
          See them in the Archive
        </Link>
      </>
    )
  const when =
    nextDue <= 0 ? 'now' : nextDue === 1 ? 'tomorrow' : `in ${nextDue} days`
  return (
    <>
      <h2>{reviewedNow ? 'All reviewed :)' : 'All caught up :)'}</h2>
      <p className="opacity-90">Next review {when}</p>
    </>
  )
}

export const FlashcardsRunner = (props: FlashcardsRunnerProps) => {
  const { lang, progressKey } = props
  const [index, setIndex] = useState(0)
  // Suspends (shows App's loading screen) until this deck's cards have downloaded
  const deck: FlashcardsType<CardKinds> = use(props.deck.load())
  // Spaced repetition: only the cards due for review (see deckStats). The list is
  // fixed when the deck opens, so reviewing a card doesn't shift the ones after
  // it. Cards swiped today aren't due again until a later day, so reopening the
  // deck carries on with the rest instead of starting over.
  const [cards] = useState(() =>
    deck.cards.filter((card) => isDue(getStats(), lang, card.id))
  )
  const selectedLanguage = lang === 'noun' ? NOUN_LANGUAGES : [lang]

  const handleResolve = (change: MLChange) => {
    // today's review: right raises the card's level in this deck's language,
    // down lowers it, left keeps it (noun decks keep one level for all languages)
    reviewCard(lang, cards[index].id, change)
    const next = index + 1
    // reviewing every due card moves the deck to Done on the home screen and
    // counts one more completion
    if (next >= cards.length) {
      markDeckDone(progressKey)
      addCompletion(progressKey)
    }
    setIndex(next)
  }

  // The card that's coming back on top after "See Previous Card", so it can glide
  // in instead of just appearing
  const [returningId, setReturningId] = useState<string | null>(null)
  const handlePrevious = () => {
    if (index <= 0) return
    const previous = index - 1
    stopSpeech()
    setReturningId(cards[previous].id)
    setIndex(previous)
  }

  if (index >= cards.length)
    return (
      // white with a shadow, to read over the deck's gradient background
      <div className="flex h-full w-full flex-col items-center justify-center gap-4 text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.4)]">
        <EndMessage
          lang={lang}
          cardIds={deck.cards.map((card) => card.id)}
          reviewedNow={cards.length > 0}
        />
        <Link to={homePath(lang)}>Go back to HOME</Link>
      </div>
    )

  return (
    <div className="relative flex h-dvh flex-col items-center justify-start pt-[50dvh]">
      <DeckControls canGoBack={index > 0} onPrevious={handlePrevious} />
      {getVisible(cards, index).map(({ card, isFront }) => {
        // Every card in a deck matches the deck's kind, but TypeScript can't see that
        // through the loaded deck, so it's stated once here
        const kindAndCard = {
          flashcardKind: deck.kind,
          flashcard: card,
        } as KindAndCard

        return (
          <FlashcardsLayout
            key={card.id}
            {...kindAndCard}
            isFront={isFront}
            returning={card.id === returningId}
            selectedLanguageCode={selectedLanguage}
            masteryLang={lang}
            onResolve={isFront ? handleResolve : () => {}}
          />
        )
      })}
    </div>
  )
}
