import { use, useState } from 'react'
import {
  type LanguageCodesType,
  type CardKinds,
  type FlashcardsType,
  type LanguageOptionsType,
} from '../../assets/Flashcards/Flashcards.type'
import { FlashcardsLayout, type KindAndCard } from './Flashcards.layout'
import { Link } from 'react-router'
import type { LazyDeck } from '@/assets/Flashcards/lazyDeck'
import { loadProgress, markDeckDone, saveProgress } from './deckProgress'
import { homePath } from './deckRoutes'
import { DeckControls } from './DeckControls'
import { stopSpeech } from '@/utils/speak'
import { addCompletion, applyMasteryChange } from './deckStats'
import type { MLChange } from '@/hooks/useSwipeableCard'

// The order languages appear (and are read aloud) on noun cards
const NOUN_LANGUAGES: LanguageCodesType[] = ['DE', 'IT', 'CN', 'KR', 'JP']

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

export const FlashcardsRunner = (props: FlashcardsRunnerProps) => {
  const { lang, progressKey } = props
  // resume where this deck was left off today, if anywhere
  const [currentIndex, setCurrentIndex] = useState<number>(() =>
    loadProgress(progressKey)
  )
  // Suspends (shows App's loading screen) until this deck's cards have downloaded
  const deck: FlashcardsType<CardKinds> = use(props.deck.load())
  const selectedLanguage = lang === 'noun' ? NOUN_LANGUAGES : [lang]
  // a saved spot past the end (e.g. the deck got shorter) just shows the end screen
  const index = Math.min(currentIndex, deck.cards.length)

  const handleResolve = (change: MLChange) => {
    // right raises the card's mastery in this deck's language, down lowers it,
    // left keeps it (noun decks keep one level for all their languages)
    applyMasteryChange(lang, deck.cards[index].id, change)
    const next = index + 1
    // finishing the deck moves it to Done on the home screen, forgets its spot
    // and counts one more completion
    if (next >= deck.cards.length) {
      markDeckDone(progressKey)
      addCompletion(progressKey)
    } else saveProgress(progressKey, next)
    setCurrentIndex(next)
  }

  // The card that's coming back on top after "See Previous Card", so it can glide
  // in instead of just appearing
  const [returningId, setReturningId] = useState<string | null>(null)
  const handlePrevious = () => {
    if (index <= 0) return
    const previous = index - 1
    stopSpeech()
    saveProgress(progressKey, previous) // a refresh stays on it
    setReturningId(deck.cards[previous].id)
    setCurrentIndex(previous)
  }

  if (index >= deck.cards.length)
    return (
      // white with a shadow, to read over the deck's gradient background
      <div className="flex h-full w-full flex-col items-center justify-center gap-4 text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.4)]">
        <h2>No More Cards :)</h2>
        <Link to={homePath(lang)}>Go back to HOME</Link>
      </div>
    )

  return (
    <div className="relative flex h-dvh flex-col items-center justify-start pt-[50dvh]">
      <DeckControls canGoBack={index > 0} onPrevious={handlePrevious} />
      {getVisible(deck.cards, index).map(({ card, isFront }) => {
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
