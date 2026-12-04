import { use, useState } from 'react'
import {
  LANGUAGE_CODES,
  type CardKinds,
  type FlashcardsType,
  type LanguageOptionsType,
} from '../../assets/Flashcards/Flashcards.type'
import { FlashcardsLayout, type KindAndCard } from './Flashcards.layout'
import { Link } from 'react-router'
import type { LazyDeck } from '@/assets/Flashcards/lazyDeck'

type FlashcardsRunnerProps = {
  lang: LanguageOptionsType
  deck: LazyDeck<CardKinds>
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
  const { lang } = props
  const [currentIndex, setCurrentIndex] = useState<number>(0)
  // Suspends (shows App's loading screen) until this deck's cards have downloaded
  const deck: FlashcardsType<CardKinds> = use(props.deck.load())
  const selectedLanguage = lang === 'noun' ? [...LANGUAGE_CODES] : [lang]

  const handleResolve = () => {
    // TODO: update card.masteryLevel based on `change`
    setCurrentIndex((i) => i + 1)
  }

  if (currentIndex >= deck.cards.length)
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-4">
        <h2>No More Cards :)</h2>
        <Link to={'/'}>Go back to HOME</Link>
      </div>
    )

  return (
    <div className="relative flex h-dvh flex-col items-center justify-end pb-10 md:justify-center">
      {getVisible(deck.cards, currentIndex).map(({ card, isFront }) => {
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
            selectedLanguageCode={selectedLanguage}
            onResolve={isFront ? handleResolve : () => {}}
          />
        )
      })}
    </div>
  )
}
